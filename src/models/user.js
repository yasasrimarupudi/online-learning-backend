const db = require("../config/database");

const findByEmail = (email) =>
  new Promise((resolve, reject) => {
    db.get("SELECT * FROM users WHERE email = ?", [email], (e, row) => (e ? reject(e) : resolve(row)));
  });

const findById = (id) =>
  new Promise((resolve, reject) => {
    db.get("SELECT * FROM users WHERE id = ?", [id], (e, row) => (e ? reject(e) : resolve(row)));
  });

const createUser = (u) =>
  new Promise((resolve, reject) => {
    const sql = `INSERT INTO users (name, email, password, mobile, target_exam, preferred_language, role)
                 VALUES (?,?,?,?,?,?,?)`;
    db.run(sql, [u.name, u.email, u.password, u.mobile, u.targetExam, u.preferredLanguage, u.role], function (e) {
      if (e) return reject(e);
      resolve({ id: this.lastID, ...u });
    });
  });

module.exports = { findByEmail, findById, createUser };
