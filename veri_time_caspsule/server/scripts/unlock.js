const mongoose = require("mongoose");
const dotenv = require("dotenv");
const EventConfig = require("../models/eventConfig");

dotenv.config();

const unlockEvent = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to database");

    const config = await EventConfig.findById("timeCapsuleEvent");

    if (config) {
      // Set unlock date to NOW
      config.unlockDate = new Date();
      config.isUnlocked = true;
      await config.save();

      console.log("Event unlocked!");
      console.log("   Unlock Date:", config.unlockDate);
      console.log("   Is Unlocked:", config.isUnlocked);
    } else {
      console.log(" No event config found");
    }

    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

unlockEvent();
