const db = require("../config/database");

const ensureEnrolled = (req, res, next) => {
  const userId = req.user?.id;
  const courseId = Number(req.params.courseId || req.params.id || req.query.courseId);
  if (!userId || !courseId) return res.status(400).json({ success: false, message: "Missing user or course" });

  const sql = `SELECT 1 FROM enrollments WHERE user_id = ? AND course_id = ? AND date('now') <= expiry_date`;
  db.get(sql, [userId, courseId], (err, row) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    if (!row) return res.status(403).json({ success: false, message: "Not enrolled or subscription expired" });
    next();
  });
};

module.exports = { ensureEnrolled };
