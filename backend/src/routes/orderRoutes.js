const express = require('express');
const { createOrder, listOrders, stats } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/meta/stats', protect, adminOnly, stats);

router.route('/')
  .get(protect, listOrders)
  .post(protect, createOrder);

module.exports = router;
