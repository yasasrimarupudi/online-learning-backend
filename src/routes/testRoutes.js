const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/testController");
const { authenticate } = require("../middleware/auth");

router.get("/", authenticate, ctrl.getTests);
router.post("/:id/start", authenticate, ctrl.startTest);
router.post("/:sessionId/submit", authenticate, ctrl.submitTest);

module.exports = router;
