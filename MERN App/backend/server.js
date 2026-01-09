// ===========================
// Restaurant Reservation System - Backend Server
// Simple Express + MongoDB Backend for CRUD Operations
// ===========================

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// ===========================
// DATABASE CONNECTION
// ===========================
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  });

// ===========================
// USER SCHEMA (for authentication)
// ===========================
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model("User", userSchema);

// ===========================
// RESERVATION SCHEMA
// ===========================
const reservationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  guests: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Reservation = mongoose.model("Reservation", reservationSchema);

// ===========================
// AUTHENTICATION APIs
// ===========================

// SIGNUP - Create new user account
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;

    // Validation
    if (!email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Create new user (Note: In production, password should be hashed)
    const newUser = new User({ email, password });
    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      userId: newUser._id,
      email: newUser.email,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// LOGIN - User authentication
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Check password (Note: In production, use bcrypt for password comparison)
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.status(200).json({
      message: "Login successful",
      userId: user._id,
      email: user.email,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ===========================
// RESERVATION CRUD APIs
// ===========================

// CREATE - Add new reservation
app.post("/api/reservations", async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, userId } = req.body;

    // Validation - Check all required fields
    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create new reservation
    const newReservation = new Reservation({
      userId,
      name,
      email,
      phone,
      date,
      time,
      guests,
    });

    const savedReservation = await newReservation.save();

    res.status(201).json({
      message: "Reservation created successfully",
      reservation: savedReservation,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// READ - Get all reservations (for display)
app.get("/api/reservations", async (req, res) => {
  try {
    // Get all reservations, sorted by date (newest first)
    const reservations = await Reservation.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Reservations fetched successfully",
      reservations,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// READ - Get single reservation by ID
app.get("/api/reservations/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid reservation ID" });
    }

    const reservation = await Reservation.findById(id);

    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    res.status(200).json({
      message: "Reservation fetched successfully",
      reservation,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// UPDATE - Update existing reservation
app.put("/api/reservations/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, date, time, guests } = req.body;

    // Validate MongoDB ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid reservation ID" });
    }

    // Validation - Check required fields
    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Update reservation
    const updatedReservation = await Reservation.findByIdAndUpdate(
      id,
      {
        name,
        email,
        phone,
        date,
        time,
        guests,
        updatedAt: new Date(),
      },
      { new: true } // Return updated document
    );

    if (!updatedReservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    res.status(200).json({
      message: "Reservation updated successfully",
      reservation: updatedReservation,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// DELETE - Remove reservation
app.delete("/api/reservations/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid reservation ID" });
    }

    const deletedReservation = await Reservation.findByIdAndDelete(id);

    if (!deletedReservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    res.status(200).json({
      message: "Reservation deleted successfully",
      reservation: deletedReservation,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ===========================
// ROOT API ENDPOINT
// ===========================
app.get("/", (req, res) => {
  res.json({
    message: "Restaurant Reservation System - Backend API",
    status: "Running",
  });
});

// ===========================
// START SERVER
// ===========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║   Restaurant Reservation System       ║
  ║         Backend Server Running        ║
  ║     Server: http://localhost:${PORT}    ║
  ╚════════════════════════════════════════╝
  `);
});

module.exports = app;
