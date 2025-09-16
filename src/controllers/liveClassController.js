const db = require("../config/database");

const getSchedule = (req, res) => {
  const { courseId } = req.query;
  const params = [];
  let where = "";
  if (courseId) { where = "WHERE course_id = ?"; params.push(courseId); }

  db.all(`SELECT * FROM live_classes ${where} ORDER BY scheduled_at`, params, (e, rows) => {
    if (e) return res.status(500).json({ success: false, message: e.message });
    res.json({ success: true, liveClasses: rows });
  });
};

const joinClass = (req, res) => {
  // Demo response
  res.json({
    success: true,
    liveClass: { joinUrl: "https://example.com/live/abc", token: "access_token", chatEnabled: true, pollsEnabled: true }
  });
};

const askQuestion = (req, res) => {
  res.json({ success: true, message: "Question submitted (demo)" });
};

module.exports = { getSchedule, joinClass, askQuestion };
