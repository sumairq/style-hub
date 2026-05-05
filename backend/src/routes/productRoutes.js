const express = require('express');
const {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  stats,
} = require('../controllers/productController');
const { listReviews, createReview } = require('../controllers/reviewController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Admin stats must come before /:id so it isn't caught by the param route.
router.get('/meta/stats', protect, adminOnly, stats);

// Nested review routes — public list, auth-required create.
router.get('/:id/reviews', listReviews);
router.post('/:id/reviews', protect, createReview);

router.route('/')
  .get(listProducts)
  .post(protect, adminOnly, createProduct);

router.route('/:id')
  .get(getProduct)
  .put(protect, adminOnly, updateProduct)
  .delete(protect, adminOnly, deleteProduct);

module.exports = router;
