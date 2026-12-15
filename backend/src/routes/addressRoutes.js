
const express = require("express");

const {
  createAddressController,
  getCustomerAddressesController,
  updateCustomerAddressController,
  deleteCustomerAddressController,
  setDefaultAddressController,
} = require("../controllers/addressController");



const authenticateCustomer = require("../middleware/authenticateCustomer");

const router = express.Router();

// All address routes are protected
router.use(authenticateCustomer);

// Add Customer Address
router.post("/", createAddressController);

// Get All Customer Addresses
router.get("/", getCustomerAddressesController);

// Update Customer Address
router.patch("/:addressId", updateCustomerAddressController);

 // Delete Customer Address
router.delete("/:addressId", deleteCustomerAddressController);

 // Set Customer Default Address
router.patch("/:addressId/default", setDefaultAddressController);



module.exports = router;
