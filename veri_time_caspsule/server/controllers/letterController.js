const Letter = require("../models/letterModel");
const User = require("../models/userModel");
const EventConfig = require("../models/eventConfig");

// Create a new letter
exports.createLetter = async (req, res) => {
  try {
    const { userId, type, content } = req.body;

    // Validate required fields
    if (!userId || !type || !content) {
      return res.status(400).json({
        status: "fail",
        message: "userId, type, and content are required",
      });
    }

    // Validate letter type
    if (!["self", "verivery"].includes(type)) {
      return res.status(400).json({
        status: "fail",
        message: 'Letter type must be either "self" or "verivery"',
      });
    }

    // Get user to auto-fill sender/receiver
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    // Check if user already submitted this type of letter
    const existingLetter = await Letter.findOne({ userId, type });
    if (existingLetter) {
      return res.status(400).json({
        status: "fail",
        message: `You have already submitted a letter to ${
          type === "self" ? "yourself" : "Verivery"
        }`,
      });
    }

    // Auto-fill sender and receiver based on type
    const sender = user.username;
    const receiver = type === "self" ? user.username : "Verivery";

    // Create the letter
    const newLetter = await Letter.create({
      userId,
      type,
      sender,
      receiver,
      content,
      writtenDate: new Date(),
    });

    // Update event stats
    const config = await EventConfig.getConfig();
    config.totalLetters += 1;
    await config.save();

    res.status(201).json({
      status: "success",
      data: {
        letter: {
          id: newLetter._id,
          type: newLetter.type,
          sender: newLetter.sender,
          receiver: newLetter.receiver,
          writtenDate: newLetter.writtenDate,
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

// Get user's letters (both self and verivery)
exports.getUserLetters = async (req, res) => {
  try {
    const { userId } = req.params;

    const letters = await Letter.getUserLetters(userId);

    if (letters.length === 0) {
      return res.status(404).json({
        status: "fail",
        message: "No letters found for this user",
      });
    }

    res.status(200).json({
      status: "success",
      results: letters.length,
      data: {
        letters: letters.map((letter) => ({
          id: letter._id,
          type: letter.type,
          sender: letter.sender,
          receiver: letter.receiver,
          content: letter.content,
          writtenDate: letter.writtenDate,
          isViewed: letter.isViewed,
        })),
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};

// Get single letter by ID
exports.getLetterById = async (req, res) => {
  try {
    const { id } = req.params;

    const letter = await Letter.findById(id);

    if (!letter) {
      return res.status(404).json({
        status: "fail",
        message: "Letter not found",
      });
    }

    // Mark as viewed if first time
    if (!letter.isViewed) {
      await letter.markAsViewed();
    }

    res.status(200).json({
      status: "success",
      data: {
        letter: {
          id: letter._id,
          type: letter.type,
          sender: letter.sender,
          receiver: letter.receiver,
          content: letter.content,
          writtenDate: letter.writtenDate,
          isViewed: letter.isViewed,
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

// Get event status and timer info
exports.getEventStatus = async (req, res) => {
  try {
    const config = await EventConfig.getConfig();

    res.status(200).json({
      status: "success",
      data: {
        event: {
          writingStartDate: config.writingStartDate,
          writingEndDate: config.writingEndDate,
          unlockDate: config.unlockDate,
          isWritingOpen: config.isWritingOpen,
          isUnlocked: config.isEventUnlocked,
          canWriteNow: config.canWriteNow,
          timeRemaining: config.getTimeRemaining(),
          totalUsers: config.totalUsers,
          totalLetters: config.totalLetters,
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

// Check user's submission status
exports.getUserSubmissionStatus = async (req, res) => {
  try {
    const { userId } = req.params;

    const letterToSelf = await Letter.findOne({ userId, type: "self" });
    const letterToVerivery = await Letter.findOne({ userId, type: "verivery" });

    res.status(200).json({
      status: "success",
      data: {
        hasSubmittedToSelf: !!letterToSelf,
        hasSubmittedToVerivery: !!letterToVerivery,
        allLettersSubmitted: !!(letterToSelf && letterToVerivery),
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};

// Get all Verivery letters (Admin only - for Verivery members to read)
exports.getAllVeriveryLetters = async (req, res) => {
  try {
    const letters = await Letter.find({ type: "verivery" })
      .populate("userId", "username")
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: letters.length,
      data: {
        letters: letters.map((letter) => ({
          id: letter._id,
          sender: letter.sender,
          content: letter.content,
          writtenDate: letter.writtenDate,
          createdAt: letter.createdAt,
        })),
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};

// Get letter statistics (Admin only)
exports.getLetterStats = async (req, res) => {
  try {
    const stats = await Letter.getStats();
    const totalUsers = await User.countDocuments();
    const totalLetters = await Letter.countDocuments();

    res.status(200).json({
      status: "success",
      data: {
        totalUsers,
        totalLetters,
        breakdown: stats,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};
