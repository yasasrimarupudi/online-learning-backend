const db = require("../config/database");

const enroll = (userId, courseId) =>
  new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO enrollments (user_id, course_id, purchase_date, expiry_date, progress)
      VALUES (?, ?, date('now'), date('now','+180 day'), 0)
    `;
    db.run(sql, [userId, courseId], function (e) {
      if (e) return reject(e);
      resolve({ id: this.lastID, userId, courseId });
    });
  });

module.exports = { enroll };
