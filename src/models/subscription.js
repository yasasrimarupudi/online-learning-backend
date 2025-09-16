const db = require("../config/database");

const Subscription = {
  getPlans: (callback) => {
    db.all(`SELECT * FROM subscriptions`, [], callback);
  },

  purchase: (userId, planId, callback) => {
    db.run(
      `INSERT INTO user_subscriptions (user_id, plan_id, purchase_date) VALUES (?, ?, datetime('now'))`,
      [userId, planId],
      function (err) {
        callback(err, { id: this.lastID });
      }
    );
  },
};

module.exports = Subscription;
