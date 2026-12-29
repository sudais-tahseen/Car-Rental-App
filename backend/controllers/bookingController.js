
const Booking = require("../models/Booking");
const Car = require("../models/Car");

// CREATE BOOKING
const createBooking = async (req, res) => {
  try {
    const { carId, pickupDate, returnDate } = req.body;

    if (!carId || !pickupDate || !returnDate) {
      return res.status(400).json({
        message: "Please provide car and booking dates."
      });
    }

    const car = await Car.findById(carId);

    if (!car) {
      return res.status(404).json({
        message: "Car not found."
      });
    }

    if (car.status !== "available") {
      return res.status(400).json({
        message: "This car is not available."
      });
    }

    const pickup = new Date(`${pickupDate}T00:00:00.000Z`);
    const returning = new Date(`${returnDate}T00:00:00.000Z`);

    if (
      Number.isNaN(pickup.getTime()) ||
      Number.isNaN(returning.getTime()) ||
      returning <= pickup
    ) {
      return res.status(400).json({
        message: "Please select valid booking dates."
      });
    }

    const totalDays = Math.ceil(
      (returning - pickup) / (1000 * 60 * 60 * 24)
    );

    const totalPrice = totalDays * car.pricePerDay;

    const existingBooking = await Booking.findOne({
      car: carId,
      status: { $in: ["pending", "confirmed"] },
      pickupDate: { $lt: returning },
      returnDate: { $gt: pickup }
    });

    if (existingBooking) {
      return res.status(409).json({
        message: "This car is already booked for these dates."
      });
    }

    const booking = await Booking.create({
      customer: req.user.id,
      car: carId,
      pickupDate: pickup,
      returnDate: returning,
      totalDays,
      totalPrice
    });

    return res.status(201).json({
      message: "Booking created successfully!",
      booking
    });

  } catch (error) {
    console.error("Create booking error:", error);

    return res.status(500).json({
      message: "Failed to create booking.",
      error: error.message
    });
  }
};

// GET LOGGED-IN CUSTOMER BOOKINGS
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      customer: req.user.id
    })
      .populate("car")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: bookings.length,
      bookings
    });

  } catch (error) {
    console.error("Get my bookings error:", error);

    return res.status(500).json({
      message: "Failed to fetch your bookings."
    });
  }
};

// GET ALL BOOKINGS (ADMIN)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customer", "fullName email")
      .populate("car")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: bookings.length,
      bookings
    });

  } catch (error) {
    console.error("Get all bookings error:", error);

    return res.status(500).json({
      message: "Failed to fetch bookings."
    });
  }
};

// UPDATE BOOKING STATUS (ADMIN)
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "confirmed",
      "cancelled",
      "completed"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid booking status."
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found."
      });
    }

    return res.status(200).json({
      message: "Booking status updated successfully.",
      booking
    });

  } catch (error) {
    console.error("Update booking status error:", error);

    return res.status(500).json({
      message: "Failed to update booking status."
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus
};
