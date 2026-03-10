const pool = require("../../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, visa_category, role = "user" } = req.body;

    const [existing] = await pool.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existing.length) {
      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const [userResult] = await pool.execute(
      "INSERT INTO users (name, email, password_hash, role, visa_category) VALUES (?, ?, ?, ?, ?)",
      [name, email, hash, role, visa_category]
    );

    const userId = userResult.insertId;
    const appId = Math.floor(100000 + Math.random() * 900000);

    // get first subsection dynamically
    const [firstStepRows] = await pool.execute(
      `SELECT id
       FROM subsections
       ORDER BY order_index ASC
       LIMIT 1`
    );

    const firstStepId = firstStepRows.length > 0 ? firstStepRows[0].id : 1;

    // create application with dynamic first step
    await pool.execute(
      "INSERT INTO applications (id, user_id, current_step_id) VALUES (?, ?, ?)",
      [appId, userId, firstStepId]
    );

    // fetch sectionSlug and stepSlug dynamically from application's current_step_id
    const [flow] = await pool.execute(
      `SELECT s.slug AS sectionSlug, ss.slug AS stepSlug
       FROM applications a
       JOIN subsections ss ON a.current_step_id = ss.id
       JOIN sections s ON ss.section_id = s.id
       WHERE a.id = ?`,
      [appId]
    );

    const sectionSlug = flow.length > 0 ? flow[0].sectionSlug : "setup";
    const stepSlug = flow.length > 0 ? flow[0].stepSlug : "eligibility";

    const token = jwt.sign(
      { id: userId, role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      success: true,
      message: "Registered successfully",
      data: {
        token,
        applicationId: appId,
        sectionSlug,
        stepSlug,
        user: { id: userId, name, email, role, visa_category }
      }
    });
  } catch (e) {
    console.error("Registration Error:", e);
    next(e);
  }
};



exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const [userRows] = await pool.execute("SELECT * FROM users WHERE email=?", [email]);
    if (!userRows.length) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const user = userRows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
      const [appRows] = await pool.execute(
      `SELECT 
        id AS applicationId, 
        current_step_id AS sectionSlug, 
        status AS stepSlug
        FROM applications 
        WHERE user_id = ? 
        ORDER BY updated_at DESC 
        LIMIT 1`, 
      [user.id]
      );

    const applicationData = appRows.length ? appRows[0] : null;
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      success: true,
      message: "Login success",
      data: { 
        token, 
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
        // These fields match the keys your frontend is looking for:
        applicationId: applicationData?.applicationId,
        sectionSlug: applicationData?.sectionSlug,
        stepSlug: applicationData?.stepSlug
      }
    });
  } catch (e) { 
    console.error("Login Error:", e);
    next(e); 
  }
};