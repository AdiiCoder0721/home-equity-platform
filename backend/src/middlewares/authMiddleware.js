const jwt = require("jsonwebtoken");
const User = require("../modules/users/user.model");
const AppError = require("../utils/AppError");

const protect = async (req, res, next) => {
  try {
    // Get JWT from Cookie
    const token = req.cookies?.token;

    if (!token) {
      return next(
        new AppError("Authentication required. Please log in.", 401)
      );
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user in database
    const user = await User.findById(decoded.id);

    if (!user) {
      return next(new AppError("User no longer exists", 401));
    }

    if (!user.isActive) {
      return next(new AppError("Account is inactive", 403));
    }

    // Attach user details to request
    req.user = user;

    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return next(
        new AppError("Invalid or expired token. Please log in again.", 401)
      );
    }

    next(error);
  }
};



module.exports = { protect };