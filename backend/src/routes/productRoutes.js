
const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const {
  validateCreateProduct,
  validateUpdateProduct,
} = require("../validators/productValidator");

const authenticateAdmin = require("../middleware/authenticateAdmin");
const authorizePermissions = require("../middleware/authorizePermissions");

// PUBLIC ROUTES
router.get("/", getProducts);
router.get("/:id", getProductById);

// ADMIN ONLY - CREATE
router.post(
  "/",
  authenticateAdmin,
  authorizePermissions("products:create"),
  validateCreateProduct,
  createProduct
);

// ADMIN ONLY - UPDATE
router.put(
  "/:id",
  authenticateAdmin,
  authorizePermissions("products:update"),
  validateUpdateProduct,
  updateProduct
);

// ADMIN ONLY - DELETE
router.delete(
  "/:id",
  authenticateAdmin,
  authorizePermissions("products:delete"),
  deleteProduct
);

module.exports = router;
