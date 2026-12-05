const mongoose = require("mongoose");

const letterSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Letter must belong to a user"],
    },
    type: {
      type: String,
      enum: ["self", "verivery"],
      required: [true, "Letter type is required"],
    },
    sender: {
      type: String,
      required: [true, "Sender name is required"],
    },
    receiver: {
      type: String,
      required: [true, "Receiver name is required"],
    },
    content: {
      type: String,
      required: [true, "Letter content cannot be empty"],
      maxlength: [10000, "Letter content cannot exceed 10000 characters"],
    },
    writtenDate: {
      type: Date,
      required: [true, "Written date is required"],
      default: Date.now,
    },
    isViewed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

letterSchema.index({ userId: 1, type: 1 });

letterSchema.methods.markAsViewed = function () {
  this.isViewed = true;
  return this.save();
};

letterSchema.statics.getUserLetters = function (userId) {
  return this.find({ userId }).sort({ type: 1 });
};

letterSchema.statics.getStats = function () {
  return this.aggregate([
    {
      $group: {
        _id: "$type",
        count: { $sum: 1 },
      },
    },
  ]);
};

module.exports = mongoose.model("Letter", letterSchema);
