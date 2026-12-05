const mongoose = require("mongoose");

const eventConfigSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: "timeCapsuleEvent",
    },

    writingStartDate: {
      type: Date,
      required: true,
    },
    writingEndDate: {
      type: Date,
      required: true,
    },

    unlockDate: {
      type: Date,
      required: true,
    },

    isWritingOpen: {
      type: Boolean,
      default: false,
    },
    isUnlocked: {
      type: Boolean,
      default: false,
    },

    totalUsers: {
      type: Number,
      default: 0,
    },
    totalLetters: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// check if writing period is active
eventConfigSchema.virtual("canWriteNow").get(function () {
  const now = new Date();
  return (
    now >= this.writingStartDate &&
    now <= this.writingEndDate &&
    this.isWritingOpen
  );
});

// check if event is unlocked
eventConfigSchema.virtual("isEventUnlocked").get(function () {
  return new Date() >= this.unlockDate || this.isUnlocked;
});

// get time remaining until unlock
eventConfigSchema.methods.getTimeRemaining = function () {
  const now = new Date();
  const diff = this.unlockDate - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
};

// Static method to get or create config
eventConfigSchema.statics.getConfig = async function () {
  let config = await this.findById("timeCapsuleEvent");

  if (!config) {
    // Create default config
    config = await this.create({
      _id: "timeCapsuleEvent",
      writingStartDate: new Date("2025-12-18"),
      writingEndDate: new Date("2025-12-22"),
      unlockDate: new Date("2026-01-09"),
      isWritingOpen: true,
      isUnlocked: false,
    });
  }

  return config;
};

module.exports = mongoose.model("EventConfig", eventConfigSchema);
