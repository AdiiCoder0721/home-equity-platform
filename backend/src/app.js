
const express = require("express");
const cors = require("cors");
const errorMiddleware = require("./middlewares/errorMiddleware");
const authRoutes = require("./modules/auth/auth.routes");
const cookieParser = require("cookie-parser");
const propertyRoutes = require("./modules/properties/property.routes");
const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Authentication routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/properties", propertyRoutes);

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Home Equity Platform API is running",
  });
});

// Centralized error handling
app.use(errorMiddleware);

module.exports = app;
