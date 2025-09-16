const Educator = require("../models/educator");

const listEducators = async (req, res) => {
  try {
    const educators = await Educator.list({ subject: req.query.subject, rating: req.query.rating });
    res.json({ success: true, educators });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

const getEducator = async (req, res) => {
  try {
    const educator = await Educator.getById(req.params.id);
    if (!educator) return res.status(404).json({ success: false, message: "Educator not found" });
    res.json({ success: true, educator });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

const followEducator = async (req, res) => {
  res.json({ success: true, message: "Followed (demo)" });
};

module.exports = { listEducators, getEducator, followEducator };
