const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// GET /api/products
// Supports ?search=&category=&minPrice=&maxPrice=&page=&limit=&featured=&sort=
const listProducts = asyncHandler(async (req, res) => {
  const {
    search,
    category,
    minPrice,
    maxPrice,
    featured,
    sort,
    page = 1,
    limit = 12,
  } = req.query;

  const filter = {};

  if (search) {
    // Regex search so partial terms match (simple + predictable for a demo).
    filter.name = { $regex: search, $options: 'i' };
  }
  if (category) filter.category = category;
  if (featured !== undefined) filter.featured = featured === 'true';

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const pageNum = Math.max(1, Number(page));
  const pageSize = Math.min(50, Math.max(1, Number(limit)));
  const skip = (pageNum - 1) * pageSize;

  // Whitelisted sort options — anything else falls back to newest.
  const SORT_MAP = {
    'price-asc': { price: 1, createdAt: -1 },
    'price-desc': { price: -1, createdAt: -1 },
    newest: { createdAt: -1 },
  };
  const sortSpec = SORT_MAP[sort] || SORT_MAP.newest;

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sortSpec).skip(skip).limit(pageSize),
    Product.countDocuments(filter),
  ]);

  res.json({
    items,
    page: pageNum,
    pageSize,
    total,
    totalPages: Math.ceil(total / pageSize) || 1,
  });
});

// GET /api/products/:id
const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

// POST /api/products  (admin)
const createProduct = asyncHandler(async (req, res) => {
  const { name, price, category, description, images, stock, featured } = req.body;
  if (!name || price == null || !category) {
    res.status(400);
    throw new Error('name, price, and category are required');
  }

  const product = await Product.create({
    name,
    price,
    category,
    description,
    images: Array.isArray(images) ? images : images ? [images] : [],
    stock,
    featured: !!featured,
  });

  res.status(201).json(product);
});

// PUT /api/products/:id  (admin)
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const fields = ['name', 'price', 'category', 'description', 'images', 'stock', 'featured'];
  for (const f of fields) {
    if (req.body[f] !== undefined) product[f] = req.body[f];
  }

  const updated = await product.save();
  res.json(updated);
});

// DELETE /api/products/:id  (admin)
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await product.deleteOne();
  res.json({ message: 'Product removed' });
});

// GET /api/products/meta/stats  (admin) — used by the dashboard overview
const stats = asyncHandler(async (_req, res) => {
  const totalProducts = await Product.countDocuments();
  res.json({ totalProducts });
});

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  stats,
};
