const db = require("../config/database");

const Progress = {
  getDashboard: (userId, callback) => {
    db.get(
      `SELECT COUNT(DISTINCT course_id) as coursesEnrolled,
              SUM(completed) as lessonsCompleted,
              SUM(watched_duration) as totalWatchTime
       FROM watch_history WHERE user_id = ?`,
      [userId],
      callback
    );
  },

  getCourseProgress: (userId, courseId, callback) => {
    db.get(
      `SELECT course_id, COUNT(*) as totalLessons, 
              SUM(completed) as completedLessons
       FROM watch_history 
       WHERE user_id = ? AND course_id = ?
       GROUP BY course_id`,
      [userId, courseId],
      callback
    );
  },
};

module.exports = Progress;
