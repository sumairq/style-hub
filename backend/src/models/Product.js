const mongoose = require('mongoose');

const CATEGORIES = ['Men', 'Women', 'Kids', 'Accessories', 'Shoes'];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: CATEGORIES, required: true, index: true },
    images: {
      type: [String],
      default: [],
      validate: (v) => Array.isArray(v),
    },
    stock: { type: Number, default: 10, min: 0 },
    featured: { type: Boolean, default: false },
    // Cached aggregates, recomputed whenever a review is created.
    // Kept on the product so list endpoints don't need an extra lookup per item.
    rating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

// Text index powers the /products?search=... endpoint
productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
module.exports.CATEGORIES = CATEGORIES;
