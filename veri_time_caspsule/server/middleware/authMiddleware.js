const User = require("../models/userModel");

exports.isAdmin = async (req, res, next) => {
  try {
    // check if admin email is provided in header
    const adminEmail = req.headers["x-admin-email"];

    if (!adminEmail) {
      return res.status(401).json({
        status: "fail",
        message: "Admin authentication required",
      });
    }

    const user = await User.findOne({ email: adminEmail });

    if (!user || user.role !== "admin") {
      return res.status(403).json({
        status: "fail",
        message: "Admin access required",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};
