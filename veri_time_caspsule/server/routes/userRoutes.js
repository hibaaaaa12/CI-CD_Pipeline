const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
//const { isAdmin } = require("../middleware/authMiddleware");

// Public routes
router.post("/", userController.createUser);
router.get("/:id", userController.getUserById);

// Admin routes
//router.get("/", isAdmin, userController.getAllUsers);
//router.post("/broadcast", isAdmin, userController.broadcastEmail);

module.exports = router;
