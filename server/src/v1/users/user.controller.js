const pool = require("../../config/db");

exports.me = async (req, res, next) => {
  try {
    const [rows] = await pool.execute("SELECT id, name, email, role FROM users WHERE id=?", [req.user.id]);
    res.json({ success: true, data: rows[0] });
  } catch (e) { next(e); }
};