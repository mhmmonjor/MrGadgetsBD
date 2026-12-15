
const mongoose = require("mongoose");
const Category = require("../models/Category");

// CREATE CATEGORY
exports.createCategory = async (req, res, next) => {
  try {
    const {
      name,
      slug,
      parent = null,
      description = "",
      image = "",
      isActive = true,
      sortOrder = 0,
    } = req.body;

    // Validate category name
    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid category name",
      });
    }

    // Validate category slug
    if (
      typeof slug !== "string" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid category slug",
      });
    }


    // Validate parent category and maximum 4-level depth
    if (parent !== null) {
      if (!mongoose.isValidObjectId(parent)) {
        return res.status(400).json({
          success: false,
          message: "Invalid parent category ID",
        });
      }

      const parentCategory = await Category.findById(parent);

      if (!parentCategory) {
        return res.status(404).json({
          success: false,
          message: "Parent category not found",
        });
      }

      if (!parentCategory.isActive) {
        return res.status(400).json({
          success: false,
          message: "Cannot add category under inactive parent",
        });
      }

      // Count parent hierarchy depth
      let currentParent = parentCategory;
      let depth = 1;
      const visited = new Set();

      while (currentParent) {
        const currentId = String(currentParent._id);

        // Protect against existing circular relationships
        if (visited.has(currentId)) {
          return res.status(400).json({
            success: false,
            message: "Circular category relationship detected",
          });
        }

        visited.add(currentId);

        // Parent chain already has 4 levels
        if (depth >= 4) {
          return res.status(400).json({
            success: false,
            message: "Maximum 4 category levels allowed",
          });
        }

        if (!currentParent.parent) {
          break;
        }

        currentParent = await Category.findById(
          currentParent.parent
        );

        if (!currentParent) {
          return res.status(400).json({
            success: false,
            message: "Invalid category hierarchy",
          });
        }

        if (!currentParent.isActive) {
          return res.status(400).json({
            success: false,
            message: "Cannot add category under inactive parent",
          });
        }

        depth++;
      }
    }

    // Create category
    const category = await Category.create({
      name: name.trim(),
      slug: slug.trim().toLowerCase(),
      parent,
      description,
      image,
      isActive,
      sortOrder,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: {
        category,
      },
    });
  } catch (error) {
    // Duplicate category slug
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Category slug already exists",
      });
    }

    // Mongoose validation error
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Category validation failed",
      });
    }

    next(error);
  }
};

// GET ALL ACTIVE CATEGORIES AS TREE
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({
      isActive: true,
    })
      .sort({ sortOrder: 1, name: 1 })
      .lean();

    const categoryMap = new Map();

    // Prepare category nodes
    for (const category of categories) {
      categoryMap.set(String(category._id), {
        ...category,
        children: [],
      });
    }

    const tree = [];

    // Build parent-child tree
    for (const category of categories) {
      const node = categoryMap.get(String(category._id));

      const parentId = category.parent
        ? String(category.parent)
        : null;

      if (parentId && categoryMap.has(parentId)) {
        categoryMap.get(parentId).children.push(node);
      } else if (!parentId) {
        tree.push(node);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      total: categories.length,
      data: {
        categories: tree,
      },
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE CATEGORY
exports.updateCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    if (!mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const allowedFields = [
      "name",
      "slug",
      "parent",
      "description",
      "image",
      "isActive",
      "sortOrder",
    ];

    const fields = Object.keys(req.body);

    if (
      fields.length === 0 ||
      fields.some((field) => !allowedFields.includes(field))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or empty update data",
      });
    }

    // Validate name
    if (req.body.name !== undefined) {
      const name = req.body.name;

      if (
        typeof name !== "string" ||
        name.trim().length < 2 ||
        name.trim().length > 100
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid category name",
        });
      }

      category.name = name.trim();
    }

    // Validate slug
    if (req.body.slug !== undefined) {
      const slug = req.body.slug;

      if (
        typeof slug !== "string" ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.trim())
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid category slug",
        });
      }

      category.slug = slug.trim();
    }

    // Validate other fields
    if (req.body.description !== undefined) {
      if (typeof req.body.description !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid description",
        });
      }
      category.description = req.body.description;
    }

    if (req.body.image !== undefined) {
      if (typeof req.body.image !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid image",
        });
      }
      category.image = req.body.image;
    }


    // Validate category status and active descendants
    if (req.body.isActive !== undefined) {
      if (typeof req.body.isActive !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "Invalid category status",
        });
      }

      if (req.body.isActive === false && category.isActive) {
        const allCategories = await Category.find()
          .select("_id parent isActive")
          .lean();

        const childrenMap = new Map();

        for (const item of allCategories) {
          if (!item.parent) continue;

          const parentId = String(item.parent);

          if (!childrenMap.has(parentId)) {
            childrenMap.set(parentId, []);
          }

          childrenMap.get(parentId).push(item);
        }

        const visited = new Set([String(category._id)]);
        const stack = [String(category._id)];

        while (stack.length > 0) {
          const currentId = stack.pop();

          for (const child of childrenMap.get(currentId) || []) {
            const childId = String(child._id);

            if (visited.has(childId)) {
              return res.status(400).json({
                success: false,
                message: "Circular category relationship detected",
              });
            }

            visited.add(childId);

            if (child.isActive) {
              return res.status(400).json({
                success: false,
                message:
                  "Cannot deactivate category with active descendants",
              });
            }

            stack.push(childId);
          }
        }
      }

      category.isActive = req.body.isActive;
    }

    if (req.body.sortOrder !== undefined) {
      if (
        !Number.isInteger(req.body.sortOrder) ||
        req.body.sortOrder < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid sort order",
        });
      }
      category.sortOrder = req.body.sortOrder;
    }

    // Validate parent and category hierarchy
    const requestedParent =
      req.body.parent !== undefined
        ? req.body.parent
        : category.parent;

    let parentId = requestedParent
      ? String(requestedParent)
      : null;

    if (parentId && !mongoose.isValidObjectId(parentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid parent category ID",
      });
    }

    const categoryIdString = String(category._id);

    if (parentId === categoryIdString) {
      return res.status(400).json({
        success: false,
        message: "Category cannot be its own parent",
      });
    }

    const allCategories = await Category.find()
      .select("_id parent isActive")
      .lean();

    const categoryMap = new Map(
      allCategories.map((item) => [
        String(item._id),
        item,
      ])
    );

    // Check parent chain, cycles and maximum depth
    let currentId = parentId;
    let depth = 1;
    const visited = new Set([categoryIdString]);

    while (currentId) {
      if (visited.has(currentId)) {
        return res.status(400).json({
          success: false,
          message: "Circular category relationship detected",
        });
      }

      visited.add(currentId);

      const current = categoryMap.get(currentId);

      if (!current) {
        return res.status(404).json({
          success: false,
          message: "Parent category not found",
        });
      }

      if (!current.isActive && category.isActive) {
        return res.status(400).json({
          success: false,
          message: "Active category cannot have inactive parent",
        });
      }

      depth++;

      if (depth > 4) {
        return res.status(400).json({
          success: false,
          message: "Maximum 4 category levels allowed",
        });
      }

      currentId = current.parent
        ? String(current.parent)
        : null;
    }

    // Check descendant depth when moving a parent
    const childrenMap = new Map();

    for (const item of allCategories) {
      if (item.parent) {
        const key = String(item.parent);

        if (!childrenMap.has(key)) {
          childrenMap.set(key, []);
        }

        childrenMap.get(key).push(String(item._id));
      }
    }

    const descendantVisited = new Set();
    const stack = [[categoryIdString, depth]];

    while (stack.length > 0) {
      const [current, currentDepth] = stack.pop();

      if (descendantVisited.has(current)) {
        return res.status(400).json({
          success: false,
          message: "Circular category relationship detected",
        });
      }

      descendantVisited.add(current);

      if (currentDepth > 4) {
        return res.status(400).json({
          success: false,
          message: "Maximum 4 category levels allowed",
        });
      }

      for (const childId of childrenMap.get(current) || []) {
        stack.push([childId, currentDepth + 1]);
      }
    }

    category.parent = parentId;

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: {
        category,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Category slug already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Category validation failed",
      });
    }

    next(error);
  }
};
