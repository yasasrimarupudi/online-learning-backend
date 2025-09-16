const Lesson = require("../models/lesson");

const getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.getById(req.params.id);
    if (!lesson) return res.status(404).json({ success: false, message: "Lesson not found" });
    res.json({ success: true, lesson });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

const updateProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { watchedDuration, totalDuration, completed } = req.body;
    await Lesson.upsertWatch(req.user.id, Number(id), watchedDuration || 0, totalDuration || 0, !!completed);
    res.json({ success: true, message: "Progress updated" });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

const saveNotes = async (req, res) => {
  // For demo: pretend we save notes (you can add a notes table if needed)
  res.json({ success: true, message: "Note saved (demo)" });
};

module.exports = { getLessonById, updateProgress, saveNotes };
