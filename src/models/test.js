const db = require("../config/database");

const list = (filters = {}) =>
  new Promise((resolve, reject) => {
    const clauses = [];
    const params = [];
    if (filters.courseId) { clauses.push("course_id = ?"); params.push(filters.courseId); }
    if (filters.type) { clauses.push("type = ?"); params.push(filters.type); }
    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    db.all(`SELECT * FROM tests ${where}`, params, (e, rows) => (e ? reject(e) : resolve(rows)));
  });

const getQuestions = (testId) =>
  new Promise((resolve, reject) => {
    db.all("SELECT * FROM test_questions WHERE test_id = ? ORDER BY id", [testId], (e, rows) => (e ? reject(e) : resolve(rows)));
  });

const createAttempt = (userId, testId, score, timeSpent, answersJson) =>
  new Promise((resolve, reject) => {
    const sql = `INSERT INTO test_attempts (user_id, test_id, score, time_spent, answers_json, attempted_at)
                 VALUES (?, ?, ?, ?, ?, datetime('now'))`;
    db.run(sql, [userId, testId, score, timeSpent, answersJson], function (e) {
      if (e) return reject(e);
      resolve({ id: this.lastID });
    });
  });

module.exports = { list, getQuestions, createAttempt };
