const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../users/user.model");
const AppError = require("../../utils/AppError");

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return next(
        new AppError("Name, email and password are required", 400)
      );
    }

    // Validate password length
    if (password.length < 8) {
      return next(
        new AppError("Password must be at least 8 characters", 400)
      );
    }

    // Allow only public registration roles
    const allowedRoles = ["homeowner", "investor"];
    const selectedRole = role || "homeowner";

    if (!allowedRoles.includes(selectedRole)) {
      return next(
        new AppError("Invalid registration role", 400)
      );
    }

    // Check whether email already exists
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return next(new AppError("Email already registered", 409));
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: selectedRole,
    });

    // Send response without password
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};


const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return next(
        new AppError("Email and password are required", 400)
      );
    }

    // Find user and explicitly include password
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    }).select("+password");

    if (!user) {
      return next(new AppError("Invalid email or password", 401));
    }

    // Check account status
    if (!user.isActive) {
      return next(new AppError("Account is inactive", 403));
    }

    // Compare entered password with hashed password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return next(new AppError("Invalid email or password", 401));
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
      }
    );

    // Send response
   // Save JWT in HttpOnly Cookie

res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  maxAge: 24 * 60 * 60 * 1000,
});


res.status(200).json({
  success: true,
  message: "Login successful",
  data: {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  },
});
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "User profile fetched successfully",
      data: {
        user: {
          id: req.user._id,
          name: req.user.name,
          email: req.user.email,
          role: req.user.role,
          isActive: req.user.isActive,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
  logoutUser,
};
