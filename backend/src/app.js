
const express = require("express");
const cors = require("cors");
const errorMiddleware = require("./middlewares/errorMiddleware");
const authRoutes = require("./modules/auth/auth.routes");
const cookieParser = require("cookie-parser");
const propertyRoutes = require("./modules/properties/property.routes");

const app = express();

// Allowed frontend origins
const allowedOrigins = [
  "http://localhost:3000",
  process.env.FRONTEND_URL,
].filter(Boolean);

// Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an origin (e.g. Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Authentication routes
app.use("/api/v1/auth", authRoutes);

// Property routes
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
