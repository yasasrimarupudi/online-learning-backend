const db = require("../config/database");

const LiveClass = {
  getSchedule: (filters, callback) => {
    let query = `SELECT * FROM live_classes WHERE 1=1`;
    const params = [];

    if (filters.courseId) {
      query += " AND course_id = ?";
      params.push(filters.courseId);
    }
    if (filters.date) {
      query += " AND date(scheduled_at) = ?";
      params.push(filters.date);
    }

    db.all(query, params, callback);
  },

  findById: (id, callback) => {
    db.get(`SELECT * FROM live_classes WHERE id = ?`, [id], callback);
  },
};

module.exports = LiveClass;
