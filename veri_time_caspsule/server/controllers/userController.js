const User = require("../models/userModel");

// Create a new user
exports.createUser = async (req, res) => {
  try {
    console.log("📥 Received request body:", req.body);

    const { username, email } = req.body;

    // Validate required fields
    if (!username || !username.trim()) {
      console.log("❌ Username missing");
      return res.status(400).json({
        status: "fail",
        message: "Username is required",
      });
    }

    if (!email || !email.trim()) {
      console.log("❌ Email missing");
      return res.status(400).json({
        status: "fail",
        message: "Email is required",
      });
    }

    console.log(
      "🔍 Checking for existing user with email:",
      email.trim().toLowerCase()
    );

    // Check if email already registered
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      console.log("⚠️ User already exists");
      return res.status(400).json({
        status: "fail",
        message: "Email already registered",
      });
    }

    console.log("✅ Creating new user...");

    // Create the user
    const newUser = await User.create({
      username: username.trim(),
      email: email.trim(),
    });

    console.log("✅ User created successfully:", newUser._id);

    res.status(201).json({
      status: "success",
      data: {
        user: {
          id: newUser._id,
          username: newUser.username,
          email: newUser.email,
          createdAt: newUser.createdAt,
        },
      },
    });
  } catch (error) {
    console.error("❌ CREATE USER ERROR:", error);
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Stack:", error.stack);

    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

// Get user by ID ← THIS WAS MISSING!
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          createdAt: user.createdAt,
        },
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};

// Get all users (Admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-__v");

    res.status(200).json({
      status: "success",
      results: users.length,
      data: {
        users,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};

// Broadcast email to all users (Admin only)
exports.broadcastEmail = async (req, res) => {
  try {
    const { subject, message } = req.body;

    if (!subject || !message) {
      return res.status(400).json({
        status: "fail",
        message: "Subject and message are required",
      });
    }

    const users = await User.find({ role: "user" });
    const emailService = require("../utils/emailService");

    // Send emails to all users
    const emailPromises = users.map((user) =>
      emailService.sendEmail({
        to: user.email,
        subject: subject,
        text: message,
      })
    );

    await Promise.all(emailPromises);

    res.status(200).json({
      status: "success",
      message: `Broadcast sent to ${users.length} users`,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};
