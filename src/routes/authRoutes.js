const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/authController");

// Learner register
router.post("/register", ctrl.register);

// Educator register
router.post("/educator/register", ctrl.registerEducator);

// Login
router.post("/login", ctrl.login);

module.exports = router;
