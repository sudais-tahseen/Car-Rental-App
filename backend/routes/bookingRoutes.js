
const express = require("express");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus
} = require("../controllers/bookingController");

const router = express.Router();

// Customer: Create booking
router.post(
  "/",
  protect,
  authorizeRoles("customer"),
  createBooking
);

// Customer: Get their own bookings
router.get(
  "/my-bookings",
  protect,
  authorizeRoles("customer"),
  getMyBookings
);

// Admin: Get all bookings
router.get(
  "/all",
  protect,
  authorizeRoles("admin"),
  getAllBookings
);

// Admin: Update booking status
router.patch(
  "/:id/status",
  protect,
  authorizeRoles("admin"),
  updateBookingStatus
);

module.exports = router;
