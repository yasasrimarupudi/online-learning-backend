const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/educatorController");
const { authenticate } = require("../middleware/auth");

router.get("/", ctrl.listEducators);
router.get("/:id", ctrl.getEducator);
router.post("/:id/follow", authenticate, ctrl.followEducator);

module.exports = router;
