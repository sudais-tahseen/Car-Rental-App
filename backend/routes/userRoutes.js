const express = require("express");
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Profile route working!",
    user: req.user
  });
});

router.get(
  "/owner-area",
  protect,
  authorizeRoles("owner"),
  (req, res) => {
    res.status(200).json({
      message: "Owner route working!"
    });
  }
);

module.exports = router;