
const Customer = require("../models/Customer");
const bcrypt = require("bcryptjs");

// Customer Registration Controller
exports.registerCustomerController = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body || {};

    // Validate required fields
    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 60 ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== "string" ||
      password.length < 12 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid name, email and password (12 characters minimum, 72 bytes maximum) are required",
      });
    }

    // Validate optional phone
    if (
      phone !== undefined &&
      phone !== null &&
      (typeof phone !== "string" ||
        !/^01[3-9]\d{8}$/.test(phone.trim()))
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid Bangladesh mobile number",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check existing account
    const existingCustomer = await Customer.findOne({
      email: normalizedEmail,
    });

    if (existingCustomer) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    // Hash password securely
    const hashedPassword = await bcrypt.hash(password, 12);

    // Save customer
    const customer = await Customer.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      phone: phone?.trim() || null,
      isEmailVerified: false,
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      message: "Customer registered successfully",
      data: {
        customer: {
          id: customer._id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          isEmailVerified: customer.isEmailVerified,
        },
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid customer information",
      });
    }

    console.error("Customer Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const jwt = require("jsonwebtoken");

// Customer Login Controller
exports.loginCustomerController = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    // Validate input
    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Find customer including password
    const customer = await Customer.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!customer) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
      password,
      customer.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check account status
    if (!customer.isActive) {
      return res.status(403).json({
        success: false,
        message: "Customer account is inactive",
      });
    }

    // Ensure JWT secret is configured
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    // Generate customer access token
    const token = jwt.sign(
      { type: "customer" },
      process.env.JWT_SECRET,
      {
        subject: customer._id.toString(),
        expiresIn: "15m",
        algorithm: "HS256",
      }
    );

    // Update last login
    customer.lastLogin = new Date();
    await Customer.updateOne(
      { _id: customer._id },
      { $set: { lastLogin: customer.lastLogin } }
    );

    return res.status(200).json({
      success: true,
      message: "Customer login successful",
      data: {
        customer: {
          id: customer._id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          isEmailVerified: customer.isEmailVerified,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Customer Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get Logged-in Customer Profile
exports.getCustomerProfileController = async (req, res) => {
  try {
    const customer = req.customer;

    return res.status(200).json({
      success: true,
      message: "Customer profile fetched successfully",
      data: {
        customer: {
          id: customer._id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          isEmailVerified: customer.isEmailVerified,
          createdAt: customer.createdAt,
        },
      },
    });
  } catch (error) {
    console.error("Get Customer Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Update Logged-in Customer Profile
exports.updateCustomerProfileController = async (req, res) => {
  try {
    const { name, phone } = req.body || {};
    const updates = {};

    // Only allow name and phone updates
    if (
      Object.keys(req.body || {}).some(
        (key) => !["name", "phone"].includes(key)
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Only name and phone can be updated",
      });
    }

    if (name === undefined && phone === undefined) {
      return res.status(400).json({
        success: false,
        message: "Provide name or phone to update",
      });
    }

    // Validate name
    if (name !== undefined) {
      if (
        typeof name !== "string" ||
        name.trim().length < 2 ||
        name.trim().length > 60
      ) {
        return res.status(400).json({
          success: false,
          message: "Name must contain 2 to 60 characters",
        });
      }

      updates.name = name.trim();
    }

    // Validate Bangladesh phone or allow clearing it
    if (phone !== undefined) {
      if (
        phone !== null &&
        (typeof phone !== "string" ||
          !/^01[3-9]\d{8}$/.test(phone.trim()))
      ) {
        return res.status(400).json({
          success: false,
          message: "Enter a valid Bangladesh mobile number",
        });
      }

      updates.phone = phone === null ? null : phone.trim();
    }

    const customer = await Customer.findByIdAndUpdate(
      req.customer._id,
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Customer profile updated successfully",
      data: {
        customer: {
          id: customer._id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          isEmailVerified: customer.isEmailVerified,
        },
      },
    });
  } catch (error) {
    console.error("Update Customer Profile Error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid profile information",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


