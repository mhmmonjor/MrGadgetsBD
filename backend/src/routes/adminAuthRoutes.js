const authorizePermissions = require("../middleware/authorizePermissions");
const express = require("express");

const {
  adminLoginController,
  adminProfileController,
  createStaffController,
  getAllStaffController,
  updateStaffController,
  deleteStaffController,
} = require("../controllers/adminAuthController");

const authenticateAdmin = require("../middleware/authenticateAdmin");
const authorizeRoles = require("../middleware/authorizeRoles");

const router = express.Router();

// Admin Login (Public)
router.post("/login", adminLoginController);

// Protected Admin Profile
router.get(
  "/profile",
  authenticateAdmin,
  adminProfileController
);

// Owner Only Route
router.get(
  "/owner-check",
  authenticateAdmin,
  authorizeRoles("owner"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Owner access granted successfully",
      data: {
        name: req.admin.name,
        role: req.admin.role,
      },
    });
  }
);
// Products Read Permission Test
router.get(
  "/products-access",
  authenticateAdmin,
  authorizePermissions("products:read"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Products read permission granted successfully",
      data: {
        name: req.admin.name,
        role: req.admin.role,
      },
    });
  }
);

// Products Delete Permission Test
router.get(
  "/products-delete-access",
  authenticateAdmin,
  authorizePermissions("products:delete"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Products delete permission granted successfully",
    });
  }
);

// Create Staff (Owner Only)
router.post(
  "/staff",
  authenticateAdmin,
  authorizeRoles("owner"),
  createStaffController
);

// Get All Staff (Owner Only)
router.get(
  "/staff",
  authenticateAdmin,
  authorizeRoles("owner"),
  getAllStaffController
);
// Update Staff (Owner Only)
router.patch(
  "/staff/:id",
  authenticateAdmin,
  authorizeRoles("owner"),
  updateStaffController
);
// Delete Staff (Owner Only) — NEW
router.delete(
  "/staff/:id",
  authenticateAdmin,
  authorizeRoles("owner"),
  deleteStaffController
);
module.exports = router;
