const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/lessonController");
const { authenticate } = require("../middleware/auth");
const { ensureEnrolled } = require("../middleware/enrollment");

// ensureEnrolled uses :id (lesson id) only if your query checks course; here we just demo auth
router.get("/:id", authenticate, ctrl.getLessonById);
router.post("/:id/progress", authenticate, ctrl.updateProgress);
router.post("/:id/notes", authenticate, ctrl.saveNotes);

module.exports = router;
