import asyncHandler from "../middleware/asyncHandler.js";
import Product from "../models/Product.js";

export const listProducts = asyncHandler(async (req, res) => {
  const { q, category, min, max, page = 1, limit = 12 } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: "i" };
  if (category) filter.category = category;
  if (min || max)
    filter.price = { ...(min && { $gte: +min }), ...(max && { $lte: +max }) };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Product.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Product.countDocuments(filter),
  ]);
  res.json({
    items,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
  });
});

export const getProduct = asyncHandler(async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json(p);
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json({ message: "Deleted" });
});

// NEW: list distinct categories for dynamic filter
export const listCategories = asyncHandler(async (req, res) => {
  const cats = await Product.distinct("category");
  res.json({ categories: cats.sort() });
});
