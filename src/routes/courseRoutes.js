const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/courseController");
const { authenticate } = require("../middleware/auth");

router.get("/", ctrl.getCourses);
router.get("/:id", ctrl.getCourseById);
router.post("/:id/enroll", authenticate, ctrl.enrollCourse);

module.exports = router;
