const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/liveClassController");
const { authenticate } = require("../middleware/auth");

router.get("/schedule", authenticate, ctrl.getSchedule);
router.post("/:id/join", authenticate, ctrl.joinClass);
router.post("/:id/questions", authenticate, ctrl.askQuestion);

module.exports = router;
