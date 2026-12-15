
const express = require("express");

const {
  registerCustomerController,
  loginCustomerController,
  getCustomerProfileController,
  updateCustomerProfileController,
} = require("../controllers/customerAuthController");

const authenticateCustomer = require("../middleware/authenticateCustomer");

const router = express.Router();

// Customer Registration (Public)
router.post("/register", registerCustomerController);

// Customer Login (Public)
router.post("/login", loginCustomerController);

// Customer Profile (Protected)
router.get(
  "/profile",
  authenticateCustomer,
  getCustomerProfileController
);
// Update Customer Profile (Protected)
router.patch(
  "/profile",
  authenticateCustomer,
  updateCustomerProfileController
);
module.exports = router;
