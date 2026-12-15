
const express = require("express");
const router = express.Router();

const {
  createCategory,
  getCategories,
  updateCategory,
} = require("../controllers/categoryController");

const {
  validateCreateCategory,
  validateUpdateCategory,
} = require("../validators/categoryValidator");

const authenticateAdmin = require("../middleware/authenticateAdmin");
const authorizePermissions = require("../middleware/authorizePermissions");

// PUBLIC ROUTE - GET CATEGORY TREE
router.get("/", getCategories);

// PROTECTED ROUTE - CREATE CATEGORY
router.post(
  "/",
  authenticateAdmin,
  authorizePermissions("categories:create"),
  validateCreateCategory,
  createCategory
);

// PROTECTED ROUTE - UPDATE CATEGORY
router.patch(
  "/:categoryId",
  authenticateAdmin,
  authorizePermissions("categories:update"),
  validateUpdateCategory,
  updateCategory
);

module.exports = router;
