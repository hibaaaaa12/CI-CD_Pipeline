const EventConfig = require("../models/eventConfig");

// Check if writing is allowed
exports.checkWritingAllowed = async (req, res, next) => {
  try {
    const config = await EventConfig.getConfig();

    if (!config.canWriteNow) {
      return res.status(403).json({
        status: "fail",
        message:
          "The writing period has ended. Letters cannot be submitted at this time.",
        writingEndDate: config.writingEndDate,
        unlockDate: config.unlockDate,
      });
    }

    req.eventConfig = config;
    next();
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

// Check if letters are unlocked
exports.checkLettersUnlocked = async (req, res, next) => {
  try {
    const config = await EventConfig.getConfig();

    if (!config.isEventUnlocked) {
      return res.status(403).json({
        status: "fail",
        message:
          "Letters are not yet unlocked. Please wait until the unlock date.",
        unlockDate: config.unlockDate,
        timeRemaining: config.getTimeRemaining(),
      });
    }

    req.eventConfig = config;
    next();
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};
