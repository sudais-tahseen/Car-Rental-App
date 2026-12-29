
const Car = require("../models/Car");

// ADD CAR
const addCar = async (req, res) => {
  try {
    const {
      brand,
      model,
      year,
      pricePerDay,
      location,
      description
    } = req.body;

    // Convert numeric values
    const carYear = Number(year);
    const dailyPrice = Number(pricePerDay);

    // Validate required fields
    if (
      !brand ||
      !model ||
      !year ||
      !pricePerDay ||
      !location ||
      !Number.isInteger(carYear) ||
      carYear < 1900 ||
      carYear > new Date().getFullYear() ||
      !Number.isFinite(dailyPrice) ||
      dailyPrice <= 0
    ) {
      return res.status(400).json({
        message: "Please enter valid car details."
      });
    }

    // Generate image URL
    const imageUrl = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : "";

    // Save car in MongoDB
    const car = await Car.create({
      owner: req.user.id,
      brand,
      model,
      year: carYear,
      pricePerDay: dailyPrice,
      location,
      imageUrl,
      description
    });

    return res.status(201).json({
      message: "Car added successfully!",
      car
    });

  } catch (error) {
    console.error("Add car error:", error.message);

    return res.status(500).json({
      message: "Failed to add car."
    });
  }
};


// GET ALL AVAILABLE CARS
const getCars = async (req, res) => {
  try {
    const cars = await Car.find({ status: "available" })
      .populate("owner", "fullName");

    res.status(200).json({
      count: cars.length,
      cars
    });

  } catch (error) {
    console.error("Get cars error:", error.message);

    res.status(500).json({
      message: "Failed to fetch cars."
    });
  }
};


// GET SINGLE CAR DETAILS
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id)
      .populate("owner", "fullName");

    if (!car) {
      return res.status(404).json({
        message: "Car not found."
      });
    }

    return res.status(200).json({
      car
    });

  } catch (error) {
    console.error("Get car details error:", error.message);

    return res.status(500).json({
      message: "Failed to fetch car details."
    });
  }
};


// GET LOGGED-IN OWNER'S CARS
const getMyCars = async (req, res) => {
  try {
    const cars = await Car.find({
      owner: req.user.id
    });

    return res.status(200).json({
      count: cars.length,
      cars
    });

  } catch (error) {
    console.error("Get my cars error:", error.message);

    return res.status(500).json({
      message: "Failed to fetch your cars."
    });
  }
};


// DELETE CAR
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id
    });

    if (!car) {
      return res.status(404).json({
        message: "Car not found or you don't have permission."
      });
    }

    return res.status(200).json({
      message: "Car deleted successfully!"
    });

  } catch (error) {
    console.error("Delete car error:", error.message);

    return res.status(500).json({
      message: "Failed to delete car."
    });
  }
};


// UPDATE CAR
const updateCar = async (req, res) => {
  try {
    const updates = {};

    const allowedFields = [
      "brand",
      "model",
      "year",
      "pricePerDay",
      "location",
      "description"
    ];

    // Collect updated fields
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    // Convert numeric values
    if (updates.year !== undefined) {
      updates.year = Number(updates.year);

      if (
        !Number.isInteger(updates.year) ||
        updates.year < 1900 ||
        updates.year > new Date().getFullYear()
      ) {
        return res.status(400).json({
          message: "Please enter a valid car year."
        });
      }
    }

    if (updates.pricePerDay !== undefined) {
      updates.pricePerDay = Number(updates.pricePerDay);

      if (
        !Number.isFinite(updates.pricePerDay) ||
        updates.pricePerDay <= 0
      ) {
        return res.status(400).json({
          message: "Please enter a valid daily price."
        });
      }
    }

    // Add new image URL if an image was uploaded
    if (req.file) {
      updates.imageUrl =
        `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No changes provided."
      });
    }

    // Update only the logged-in owner's car
    const car = await Car.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user.id
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!car) {
      return res.status(404).json({
        message: "Car not found or you don't have permission."
      });
    }

    return res.status(200).json({
      message: "Car updated successfully!",
      car
    });

  } catch (error) {
    console.error("Update car error:", error.message);

    return res.status(500).json({
      message: "Failed to update car."
    });
  }
};


// EXPORT CONTROLLERS
module.exports = {
  addCar,
  getCars,
  getMyCars,
  deleteCar,
  updateCar,
  getCarById
};
