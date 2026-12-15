
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Admin Login Controller
exports.adminLoginController = async (req, res) => {
    try {
        // 1. Get email and password
        const { email, password } = req.body;

        // 2. Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        // 3. Find admin by email
        const admin = await Admin.findOne({
            email: email.toLowerCase().trim(),
        }).select("+password");

        // 4. Check admin exists
        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // 5. Check admin active status
        if (!admin.isActive) {
            return res.status(403).json({
                success: false,
                message: "Your admin account is inactive",
            });
        }

        // 6. Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // 7. Check JWT Secret
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing from .env");
        }

        // 8. Generate JWT Token
        const token = jwt.sign(
            {
                role: admin.role,
            },
            process.env.JWT_SECRET,
            {
                subject: admin._id.toString(),
                expiresIn: "30m",
                algorithm: "HS256",
            }
        );

        // 9. Update last login
        admin.lastLogin = new Date();
        await admin.save();

        // 10. Send response
        return res.status(200).json({
            success: true,
            message: "Admin login successful",
            data: {
                admin: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email,
                    role: admin.role,
                    permissions: admin.permissions,
                },
                token,
            },
        });

    } catch (error) {
        console.error("Admin Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}
// Get Logged-in Admin Profile
exports.adminProfileController = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            message: "Admin profile fetched successfully",
            data: {
                admin: {
                    id: req.admin._id,
                    name: req.admin.name,
                    email: req.admin.email,
                    role: req.admin.role,
                    permissions: req.admin.permissions,
                    lastLogin: req.admin.lastLogin,
                },
            },
        });
    } catch (error) {
        console.error("Admin Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

const allowedPermissions = [
    "dashboard:read",
    "products:read",
    "products:create",
    "products:update",
    "products:delete",
    "orders:read",
    "orders:update",
    "customers:read",
];

// Create Staff Admin Controller
exports.createStaffController = async (req, res) => {
    try {
        const { name, email, password, permissions = [] } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required",
            });
        }

        if (password.length < 12) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 12 characters",
            });
        }

        if (!Array.isArray(permissions)) {
            return res.status(400).json({
                success: false,
                message: "Permissions must be an array",
            });
        }

        const invalidPermissions = permissions.filter(
            (permission) => !allowedPermissions.includes(permission)
        );

        if (invalidPermissions.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid permissions provided",
                errors: invalidPermissions,
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingAdmin = await Admin.findOne({
            email: normalizedEmail,
        });

        if (existingAdmin) {
            return res.status(409).json({
                success: false,
                message: "An admin account with this email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const staff = await Admin.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "staff",
            permissions,
            isActive: true,
        });

        return res.status(201).json({
            success: true,
            message: "Staff account created successfully",
            data: {
                admin: {
                    id: staff._id,
                    name: staff.name,
                    email: staff.email,
                    role: staff.role,
                    permissions: staff.permissions,
                },
            },
        });

    } catch (error) {
        console.error("Create Staff Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

// Get All Staff Accounts Controller
exports.getAllStaffController = async (req, res) => {
    try {
        const staffList = await Admin.find({ role: "staff" })
            .select(
                "name email role permissions isActive lastLogin createdAt"
            )
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Staff accounts fetched successfully",
            total: staffList.length,
            data: {
                staff: staffList,
            },
        });
    } catch (error) {
        console.error("Get All Staff Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

// Update Staff Controller
exports.updateStaffController = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, permissions, isActive } = req.body;

        // Find Staff Account
        const staff = await Admin.findOne({
            _id: id,
            role: "staff",
        });

        if (!staff) {
            return res.status(404).json({
                success: false,
                message: "Staff account not found",
            });
        }

        // Update Name
        if (name !== undefined) {
            if (typeof name !== "string" || name.trim().length < 2) {
                return res.status(400).json({
                    success: false,
                    message: "Name must contain at least 2 characters",
                });
            }

            staff.name = name.trim();
        }

        // Update Email
        if (email !== undefined) {
            if (typeof email !== "string" || !email.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Valid email is required",
                });
            }

            const normalizedEmail = email.toLowerCase().trim();

            const existingAdmin = await Admin.findOne({
                email: normalizedEmail,
                _id: { $ne: id },
            });

            if (existingAdmin) {
                return res.status(409).json({
                    success: false,
                    message: "Email already exists",
                });
            }

            staff.email = normalizedEmail;
        }

        // Update Permissions
        if (permissions !== undefined) {
            if (!Array.isArray(permissions)) {
                return res.status(400).json({
                    success: false,
                    message: "Permissions must be an array",
                });
            }


            const allowedPermissions = [
                "dashboard:read",

                "products:read",
                "products:create",
                "products:update",
                "products:delete",

                "categories:read",
                "categories:create",
                "categories:update",
                "categories:delete",

                "orders:read",
                "orders:update",
                "customers:read",
            ];


            const invalidPermissions = permissions.filter(
                (permission) => !allowedPermissions.includes(permission)
            );

            if (invalidPermissions.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid permissions provided",
                    errors: invalidPermissions,
                });
            }

            staff.permissions = [...new Set(permissions)];
        }

        // Update Active Status
        if (isActive !== undefined) {
            if (typeof isActive !== "boolean") {
                return res.status(400).json({
                    success: false,
                    message: "isActive must be true or false",
                });
            }

            staff.isActive = isActive;
        }

        await staff.save();

        return res.status(200).json({
            success: true,
            message: "Staff account updated successfully",
            data: {
                admin: {
                    id: staff._id,
                    name: staff.name,
                    email: staff.email,
                    role: staff.role,
                    permissions: staff.permissions,
                    isActive: staff.isActive,
                },
            },
        });
    } catch (error) {
        console.error("Update Staff Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
// Delete Staff Controller (Owner Only)

exports.deleteStaffController = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate Staff ID
        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid staff ID",
            });
        }

        // Delete only staff accounts
        const deletedStaff = await Admin.findOneAndDelete({
            _id: id,
            role: "staff",
        });

        if (!deletedStaff) {
            return res.status(404).json({
                success: false,
                message: "Staff account not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Staff account deleted successfully",
            data: {
                id: deletedStaff._id,
            },
        });
    } catch (error) {
        console.error("Delete Staff Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};