const db = require("../config/database");

const ensureActiveSubscription = (req, res, next) => {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ success: false, message: "Auth required" });

  const sql = `SELECT 1 FROM subscriptions WHERE user_id = ? AND status = 'active' AND date('now') <= expiry_date`;
  db.get(sql, [userId], (err, row) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    if (!row) return res.status(403).json({ success: false, message: "No active subscription" });
    next();
  });
};

module.exports = { ensureActiveSubscription };
