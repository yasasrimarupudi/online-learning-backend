const db = require("../config/database");

const list = (filters = {}) =>
  new Promise((resolve, reject) => {
    const clauses = [];
    const params = [];
    if (filters.subject) { clauses.push("instr(subjects, ?) > 0"); params.push(filters.subject); }
    if (filters.rating) { clauses.push("rating >= ?"); params.push(filters.rating); }
    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    db.all(`SELECT * FROM educators ${where}`, params, (e, rows) => (e ? reject(e) : resolve(rows)));
  });

const getById = (id) =>
  new Promise((resolve, reject) => {
    db.get("SELECT * FROM educators WHERE id = ?", [id], (e, row) => (e ? reject(e) : resolve(row)));
  });

module.exports = { list, getById };
