const db = require("../config/database");

const list = (filters = {}) =>
  new Promise((resolve, reject) => {
    const clauses = [];
    const params = [];
    if (filters.exam) { clauses.push("target_exam = ?"); params.push(filters.exam); }
    if (filters.language) { clauses.push("language = ?"); params.push(filters.language); }
    if (filters.type) { clauses.push("type = ?"); params.push(filters.type); }
    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    db.all(`SELECT * FROM courses ${where}`, params, (e, rows) => (e ? reject(e) : resolve(rows)));
  });

const getById = (id) =>
  new Promise((resolve, reject) => {
    db.get("SELECT * FROM courses WHERE id = ?", [id], (e, row) => (e ? reject(e) : resolve(row)));
  });

module.exports = { list, getById };
