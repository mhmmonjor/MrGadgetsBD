
const { z } = require("zod");

// Category Validation Schema
const categorySchema = z.object({
    name: z.string().trim().min(2).max(100),

    slug: z.string()
        .trim()
        .toLowerCase()
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Invalid category slug"
        ),

    parent: z.string()
        .regex(/^[0-9a-fA-F]{24}$/, "Invalid parent category ID")
        .nullable()
        .optional(),

    description: z.string().trim().max(1000).optional(),

    image: z.union([
        z.url(),
        z.literal("")
    ]).optional(),

    isActive: z.boolean().optional(),

    sortOrder: z.number().int().min(0).optional(),
}).strict();

// CREATE CATEGORY VALIDATION
exports.validateCreateCategory = (req, res, next) => {
    const result = categorySchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Category validation failed",
            errors: result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
    }

    req.body = result.data;
    next();
};

 // UPDATE CATEGORY VALIDATION
const validateUpdateCategory = (req, res, next) => {
  const updateSchema = categorySchema
    .partial()
    .refine(
      (data) => Object.keys(data).length > 0,
      {
        message: "At least one field is required",
      }
    );

  const result = updateSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Category validation failed",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  req.body = result.data;
  next();
};

exports.validateUpdateCategory = validateUpdateCategory;
