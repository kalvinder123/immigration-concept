const pool = require("../../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.getApplication = async (req, res, next) => {
  try {
    const appId = req.params.id;
    const [rows] = await pool.execute(
      `SELECT a.id as applicationId, u.visa_category, s.name as section_name, a.user_id
       FROM applications a 
       JOIN users u ON a.user_id = u.id
       JOIN sections s ON a.current_step_id = s.id
       WHERE a.id = ?`, 
      [appId]
    );

    if (!rows.length) return res.status(404).json({ success: false, message: "Application not found" });

    const application = rows[0];
    res.json({ success: true, data: application });
  } catch (e) { 
    console.error("Get Application Error:", e);
    next(e); 
  }
};

exports.updateApplicationStatus = async (req, res, next) => {
  try {
    console.log(req);

    const appId = req.params.id;
    const { current_step_id, status } = req.body;

    const [result] = await pool.execute(
      "UPDATE applications SET current_step_id = ?, status = ? WHERE id = ?",
      [current_step_id, status, appId]
    );

    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Application not found" });

    res.json({ success: true, message: "Application updated successfully" });
  } catch (e) { 
    console.error("Update Application Error:", e);
    next(e); 
  }
};

exports.getQuestionsByStep = async (req, res) => {
  const step = req.params.step;

  const [questions] = await pool.execute(
    "SELECT * FROM questions WHERE step_id = ?",
    [step]
  );

  const [options] = await pool.execute(
    "SELECT * FROM question_options WHERE question_id IN (SELECT id FROM questions WHERE step_id = ?)",
    [step]
  );

  res.json({
    question: questions[0],
    options: options
  });
};


exports.createAnswer = async (req, res) => {
  try {
    const { application_id, question_id, step, question_key, answer } = req.body;
    const [existing] = await pool.execute(
      "SELECT id FROM answers WHERE application_id = ? AND question_id = ? AND step = ?",
      [application_id, question_id, step]
    );

    if (existing.length > 0) {
      await pool.execute(
        "UPDATE answers SET answer = ? WHERE id = ?",
        [answer, existing[0].id]
      );
      return res.json({ success: true, message: "Answer updated successfully" });
    }
    await pool.execute(
      "INSERT INTO answers (application_id, question_id, step, question_key, answer) VALUES (?, ?, ?, ?, ?)",
      [application_id, question_id, step, question_key, answer]
    );

    res.json({ success: true, message: "Answer saved successfully" });

  } catch (err) {
    console.error("Error saving answer:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
