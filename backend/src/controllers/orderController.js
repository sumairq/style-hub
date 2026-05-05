const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

// POST /api/orders  (authenticated user)
// Recomputes prices server-side so the client can't change them.
const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    res.status(400);
    throw new Error('Order must contain at least one item');
  }

  const productIds = items.map((i) => i.productId);
  const products = await Product.find({ _id: { $in: productIds } });
  const byId = new Map(products.map((p) => [p._id.toString(), p]));

  const orderItems = [];
  let totalPrice = 0;

  for (const item of items) {
    const product = byId.get(String(item.productId));
    if (!product) {
      res.status(400);
      throw new Error(`Product ${item.productId} no longer exists`);
    }
    const qty = Math.max(1, Number(item.quantity) || 1);
    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0],
      quantity: qty,
    });
    totalPrice += product.price * qty;
  }

  const order = await Order.create({
    user: req.user._id,
    products: orderItems,
    totalPrice: Math.round(totalPrice * 100) / 100,
    shippingAddress,
    status: 'pending',
  });

  res.status(201).json(order);
});

// GET /api/orders
// Admins see every order; regular users only see their own.
const listOrders = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
  const orders = await Order.find(filter)
    .populate('user', 'name email')
    .sort({ createdAt: -1 });
  res.json(orders);
});

// GET /api/orders/meta/stats  (admin) — dashboard overview
const stats = asyncHandler(async (_req, res) => {
  const [totalOrders, totalUsers, revenueAgg] = await Promise.all([
    Order.countDocuments(),
    User.countDocuments(),
    Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalPrice' } } }]),
  ]);
  res.json({
    totalOrders,
    totalUsers,
    totalRevenue: revenueAgg[0]?.total || 0,
  });
});

module.exports = { createOrder, listOrders, stats };
