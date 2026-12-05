const cron = require("node-cron");
const EventConfig = require("../models/eventConfig");
const User = require("../models/userModel");
const Letter = require("../models/letterModel");
const emailService = require("./emailService");

// Check if event should be unlocked
exports.checkEventUnlock = cron.schedule("0 * * * *", async () => {
  try {
    const config = await EventConfig.getConfig();

    if (!config.isUnlocked && config.isEventUnlocked) {
      console.log(" Unlocking event...");

      // Mark event as unlocked
      config.isUnlocked = true;
      await config.save();

      // Send emails to all users
      const users = await User.find({ role: "user" });
      console.log(`📧 Sending unlock emails to ${users.length} users...`);

      for (const user of users) {
        try {
          await emailService.sendUnlockReminder(user, config.unlockDate);
        } catch (error) {
          console.error(`Failed to send email to ${user.email}:`, error);
        }
      }

      console.log(" Event unlocked and emails sent!");
    }
  } catch (error) {
    console.error(" Cron job error:", error);
  }
});

// Start all cron jobs
exports.startCronJobs = () => {
  this.checkEventUnlock.start();
  console.log(" Cron jobs started");
};
