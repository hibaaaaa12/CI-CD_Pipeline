const mongoose = require("mongoose");
const dotenv = require("dotenv");
const EventConfig = require("../models/eventConfig");

dotenv.config();

const lockEvent = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to database");

    const config = await EventConfig.findById("timeCapsuleEvent");

    if (config) {
      const now = new Date();

      // Set dates properly
      config.writingStartDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      config.writingEndDate = new Date("2025-12-22");
      config.unlockDate = new Date("2026-01-09");
      config.isWritingOpen = true;
      config.isUnlocked = false;

      await config.save();

      console.log(" Event locked again!");
      console.log("   Writing Start:", config.writingStartDate);
      console.log("   Writing End:", config.writingEndDate);
      console.log("   Unlock Date:", config.unlockDate);
      console.log("   Is Unlocked:", config.isUnlocked);
      console.log(
        "   Days until unlock:",
        Math.floor((config.unlockDate - now) / (1000 * 60 * 60 * 24))
      );
    } else {
      console.log(" No event config found");
    }

    process.exit(0);
  } catch (error) {
    console.error(" Error:", error);
    process.exit(1);
  }
};

lockEvent();
