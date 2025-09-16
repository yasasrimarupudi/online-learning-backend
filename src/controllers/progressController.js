const db = require("../config/database");
const { weeklyFromWatchHistory } = require("../utils/analytics");

const dashboard = (req, res) => {
  const userId = req.user.id;
  db.all("SELECT * FROM watch_history WHERE user_id = ?", [userId], (e, rows) => {
    if (e) return res.status(500).json({ success: false, message: e.message });
    const weekly = weeklyFromWatchHistory(rows);
    res.json({
      success: true,
      dashboard: {
        streakDays: 7,
        totalWatchTime: rows.reduce((s, r) => s + (r.watched_duration || 0), 0),
        coursesEnrolled: 2,
        coursesCompleted: 0,
        upcomingClasses: 1,
        pendingTests: 2,
        weeklyProgress: { watchTime: weekly, lessonsCompleted: [3,2,3,4,3,2,3] }
      }
    });
  });
};

const courseProgress = (req, res) => {
  const userId = req.user.id;
  const { courseId } = req.params;
  db.get(
    `SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?`,
    [userId, courseId],
    (e, row) => {
      if (e) return res.status(500).json({ success: false, message: e.message });
      if (!row) return res.status(404).json({ success: false, message: "Not enrolled" });
      res.json({
        success: true,
        progress: {
          courseId: Number(courseId),
          enrolledOn: row.purchase_date,
          validity: row.expiry_date,
          overallProgress: row.progress || 0,
          chapters: [],
          testsAttempted: 0,
          avgTestScore: 0,
          certificateEligible: false
        }
      });
    }
  );
};

module.exports = { dashboard, courseProgress };
