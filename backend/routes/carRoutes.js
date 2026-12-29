
const express = require("express");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  addCar,
  getCars,
  getMyCars,
  deleteCar,
  updateCar,
  getCarById
} = require("../controllers/carController");

// Initialize router FIRST
const router = express.Router();

// Get all available cars
router.get("/", getCars);

// Get owner's cars
router.get(
  "/my-cars",
  protect,
  authorizeRoles("owner"),
  getMyCars
);

// Get single car by ID
router.get("/:id", getCarById);

// Add a new car
router.post(
  "/",
  protect,
  authorizeRoles("owner"),
  upload.single("image"),
  addCar
);

// Update car
router.put(
  "/:id",
  protect,
  authorizeRoles("owner"),
  upload.single("image"),
  updateCar
);

// Delete car
router.delete(
  "/:id",
  protect,
  authorizeRoles("owner"),
  deleteCar
);

module.exports = router;
