const db = require("../config/database");

const getById = (id) =>
  new Promise((resolve, reject) => {
    db.get("SELECT * FROM lessons WHERE id = ?", [id], (e, row) => (e ? reject(e) : resolve(row)));
  });

const upsertWatch = (userId, lessonId, watchedDuration, totalDuration, completed) =>
  new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO watch_history (user_id, lesson_id, watched_duration, total_duration, completed, last_watched_at)
      VALUES (?,?,?,?,?, datetime('now'))
      ON CONFLICT(user_id, lesson_id) DO UPDATE SET
        watched_duration = excluded.watched_duration,
        total_duration = excluded.total_duration,
        completed = excluded.completed,
        last_watched_at = datetime('now')
    `;
    db.run(sql, [userId, lessonId, watchedDuration, totalDuration, completed ? 1 : 0], function (e) {
      if (e) return reject(e);
      resolve(true);
    });
  });

module.exports = { getById, upsertWatch };
