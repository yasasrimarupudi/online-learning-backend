const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/progressController");
const { authenticate } = require("../middleware/auth");

router.get("/dashboard", authenticate, ctrl.dashboard);
router.get("/course/:courseId", authenticate, ctrl.courseProgress);

module.exports = router;
