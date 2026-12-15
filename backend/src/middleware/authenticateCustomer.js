
const jwt = require("jsonwebtoken");
const Customer = require("../models/Customer");

const authenticateCustomer = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (
            typeof authHeader !== "string" ||
            !authHeader.startsWith("Bearer ")
        ) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is required",
            });
        }

        const token = authHeader.slice(7).trim();

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is required",
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"],
        });

        // Prevent admin tokens from accessing customer routes
        if (decoded.type !== "customer" || !decoded.sub) {
            return res.status(401).json({
                success: false,
                message: "Invalid customer token",
            });
        }

        const customer = await Customer.findById(decoded.sub);

        if (!customer || !customer.isActive) {
            return res.status(401).json({
                success: false,
                message: "Customer account is unavailable",
            });
        }

        req.customer = customer;
        next();
    } catch (error) {
        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired authentication token",
            });
        }

        console.error("Customer Authentication Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

module.exports = authenticateCustomer;
