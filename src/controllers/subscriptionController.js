const db = require("../config/database");

const getPlans = (req, res) => {
  db.all("SELECT * FROM subscriptions_plans", [], (e, rows) => {
    if (e) return res.status(500).json({ success: false, message: e.message });
    res.json({ success: true, plans: rows });
  });
};

const purchase = (req, res) => {
  const userId = req.user.id;
  const { planId } = req.body;
  const sql = `
    INSERT INTO subscriptions (user_id, plan_id, status, purchased_at, expiry_date)
    VALUES (?, ?, 'active', datetime('now'), date('now','+30 day'))
  `;
  db.run(sql, [userId, planId], function (e) {
    if (e) return res.status(500).json({ success: false, message: e.message });
    res.json({ success: true, subscriptionId: this.lastID });
  });
};

module.exports = { getPlans, purchase };
