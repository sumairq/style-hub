const asyncHandler = require('express-async-handler');
const mongoose = require('mongoose');
const Review = require('../models/Review');
const Product = require('../models/Product');

// Recompute Product.rating / Product.numReviews from the reviews collection.
// Called after any create/update/delete so the cached aggregates never drift.
async function recomputeProductRating(productId) {
  const agg = await Review.aggregate([
    { $match: { product: new mongoose.Types.ObjectId(productId) } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  const avg = agg[0]?.avg || 0;
  const count = agg[0]?.count || 0;
  await Product.findByIdAndUpdate(productId, {
    rating: Math.round(avg * 10) / 10, // one decimal place
    numReviews: count,
  });
}

// GET /api/products/:id/reviews  (public)
const listReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.id })
    .populate('user', 'name')
    .sort({ createdAt: -1 });
  res.json(reviews);
});

// POST /api/products/:id/reviews  (auth required)
// Body: { rating: 1..5, comment }
const createReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const productId = req.params.id;

  if (!rating || rating < 1 || rating > 5) {
    res.status(400);
    throw new Error('Rating must be between 1 and 5');
  }

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Upsert-like behaviour: if the user already reviewed this product, update it instead.
  const existing = await Review.findOne({ user: req.user._id, product: productId });
  let review;
  if (existing) {
    existing.rating = rating;
    existing.comment = comment ?? existing.comment;
    review = await existing.save();
  } else {
    review = await Review.create({
      user: req.user._id,
      product: productId,
      rating,
      comment: comment || '',
    });
  }

  await recomputeProductRating(productId);
  const populated = await review.populate('user', 'name');
  res.status(existing ? 200 : 201).json(populated);
});

module.exports = { listReviews, createReview, recomputeProductRating };
