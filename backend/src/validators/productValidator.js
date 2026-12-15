
const { z } = require("zod");

// Product Validation Schema
const productSchema = z.object({
  name: z.string().trim().min(2).max(150),
  slug: z.string().trim().min(2).max(180),
  sku: z.string().trim().min(2).max(50),
  brand: z.string().trim().max(100).optional(),
  category: z.string().trim().min(2).max(100),
  description: z.string().trim().min(5).max(5000),

  price: z.number().finite().min(0),
  compareAtPrice: z.number().finite().min(0).optional(),
  stock: z.number().int().min(0).optional(),

  images: z.array(z.string().url()).max(10).optional(),

  specifications: z.record(z.string(), z.string()).optional(),

  isFeatured: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),

  status: z
    .enum(["active", "inactive", "out_of_stock"])
    .optional(),
}).strict();

// CREATE PRODUCT VALIDATION
const validateCreateProduct = (req, res, next) => {
  const result = productSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Product validation failed",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  req.body = result.data;
  next();
};

// UPDATE PRODUCT VALIDATION
const validateUpdateProduct = (req, res, next) => {
  const updateSchema = productSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one valid field is required",
    });

  const result = updateSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Product validation failed",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  req.body = result.data;
  next();
};

module.exports = {
  validateCreateProduct,
  validateUpdateProduct,
};
