const { hashPassword, comparePassword, generateToken } = require("../utils/helpers");
const { ROLES } = require("../middleware/auth");
const User = require("../models/user");

// Register learner
const register = async (req, res) => {
  try {
    const { name, email, password, mobile, targetExam, preferredLanguage } = req.body;
    const existing = await User.findByEmail(email);
    if (existing) return res.status(409).json({ success: false, message: "Email already registered" });

    const hashed = await hashPassword(password);
    const created = await User.createUser({
      name,
      email,
      password: hashed,
      mobile,
      targetExam,
      preferredLanguage,
      role: ROLES.LEARNER,
    });

    const token = generateToken({ id: created.id, email, role: created.role });
    res.json({ success: true, message: "Learner registration successful", userId: created.id, token });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// Register educator
const registerEducator = async (req, res) => {
  try {
    const { name, email, password, mobile, qualification, experience, bio } = req.body;
    const existing = await User.findByEmail(email);
    if (existing) return res.status(409).json({ success: false, message: "Email already registered" });

    const hashed = await hashPassword(password);
    const created = await User.createUser({
      name,
      email,
      password: hashed,
      mobile,
      qualification,
      experience,
      bio,
      role: ROLES.EDUCATOR,
    });

    const token = generateToken({ id: created.id, email, role: created.role });
    res.json({ success: true, message: "Educator registration successful", userId: created.id, token });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// Login (common for both learner & educator)
const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findByEmail(email);
    if (!user) return res.status(401).json({ success: false, message: "Invalid credentials" });

    const ok = await comparePassword(password, user.password);
    if (!ok) return res.status(401).json({ success: false, message: "Invalid credentials" });
    if (role && role !== user.role) return res.status(403).json({ success: false, message: "Role mismatch" });

    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    res.json({ success: true, token });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { register, registerEducator, login };
