const Course = require("../models/course");
const Enrollment = require("../models/enrollment");

const getCourses = async (req, res) => {
  try {
    const courses = await Course.list(req.query);
    res.json({ success: true, courses });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await Course.getById(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: "Course not found" });
    res.json({ success: true, course });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

const enrollCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const result = await Enrollment.enroll(userId, Number(id));
    res.json({ success: true, message: "Enrolled", enrollmentId: result.id });
  } catch (e) {
    if (e.message.includes("UNIQUE")) {
      return res.status(409).json({ success: false, message: "Already enrolled" });
    }
    res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { getCourses, getCourseById, enrollCourse };
