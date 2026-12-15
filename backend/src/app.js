const adminAuthRoutes = require("./routes/adminAuthRoutes");
const customerAuthRoutes = require("./routes/customerAuthRoutes");
const addressRoutes = require("./routes/addressRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const productRoutes = require("./routes/productRoutes");

const app = express();

// Hide Express technology information
app.disable("x-powered-by");

// Security HTTP Headers
app.use(helmet());

// CORS Security
const allowedOrigins = [
  "http://localhost:3000",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// Request Body Security
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// API Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// Backend Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "MRGadgetsBD Backend API is Running!",
  });
});

// Product API Routes
app.use("/api/products", productRoutes);

// Category API Routes
app.use("/api/categories", categoryRoutes);

// Admin Authentication API Routes
app.use("/api/admin/auth", adminAuthRoutes);

// Customer Authentication API Routes
app.use("/api/customers/auth", customerAuthRoutes);

// Customer Address API Routes
app.use("/api/customers/addresses", addressRoutes);

// 404 Handler
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.status = 404;
  next(error);
});

// Global Error Handler
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal server error"
        : err.message,
  });
});

module.exports = app;
