const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

// Admin Authentication Middleware
const authenticateAdmin = async (req, res, next) => {
  try {
    // Get Token from Authorization Header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please login first.",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    // Verify JWT Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    // Find Admin from Database
    const admin = await Admin.findById(decoded.sub);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Admin account not found",
      });
    }

    // Check Admin Status
    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your admin account is inactive",
      });
    }

    // Attach Admin Information to Request
    req.admin = admin;

    next();

  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token. Please login again.",
      });
    }

    console.error("Admin Authentication Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = authenticateAdmin;