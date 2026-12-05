const express = require("express");
const router = express.Router();
const letterController = require("../controllers/letterController");
const { isAdmin } = require("../middleware/authMiddleware");

// Public routes
router.get("/event-status", letterController.getEventStatus);
router.get(
  "/submission-status/:userId",
  letterController.getUserSubmissionStatus
);

// Letter creation and retrieval
router.post("/", letterController.createLetter);
router.get("/user/:userId", letterController.getUserLetters);
router.get("/:id", letterController.getLetterById);

// Admin only
router.get(
  "/admin/verivery-letters",
  isAdmin,
  letterController.getAllVeriveryLetters
);
router.get("/admin/stats", isAdmin, letterController.getLetterStats);

module.exports = router;
