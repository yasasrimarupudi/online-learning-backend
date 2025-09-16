const jwt = require("jsonwebtoken");
const { ERRORS, ROLES } = require("../utils/constants");

const authenticate = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;
  if (!token) return res.status(401).json({ success: false, message: ERRORS.AUTH_REQUIRED });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = decoded; // { id, email, role }
    next();
  } catch (e) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: ERRORS.FORBIDDEN });
  }
  next();
};

module.exports = { authenticate, authorize, ROLES };
