const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/subscriptionController");
const { authenticate } = require("../middleware/auth");

router.get("/plans", ctrl.getPlans);
router.post("/purchase", authenticate, ctrl.purchase);

module.exports = router;
