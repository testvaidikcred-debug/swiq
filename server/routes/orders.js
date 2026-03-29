const express = require('express');
const Order = require('../models/Order');
const { protect, ownerOnly } = require('../middleware/auth');
const router = express.Router();

// Place order (user)
router.post('/', protect, async (req, res) => {
  try {
    const { shop, items, totalAmount, paymentMethod, note } = req.body;
    const order = await Order.create({
      user: req.user._id,
      shop,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus: 'paid', // simplified for now
      note,
      estimatedPickupTime: new Date(Date.now() + 20 * 60000),
    });
    const populated = await order.populate([
      { path: 'shop', select: 'name address' },
      { path: 'user', select: 'name email' },
    ]);

    // Emit to shop owner via socket
    const io = req.app.get('io');
    if (io) {
      io.to(`shop_${shop}`).emit('new_order', populated);
    }

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's orders
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('shop', 'name address image')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get shop orders (owner)
router.get('/shop/:shopId', protect, ownerOnly, async (req, res) => {
  try {
    const orders = await Order.find({ shop: req.params.shopId })
      .populate('user', 'name phone email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status (owner)
router.patch('/:id/status', protect, ownerOnly, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.status = req.body.status;
    if (req.body.status === 'accepted') {
      order.estimatedPickupTime = new Date(Date.now() + (req.body.prepTime || 20) * 60000);
    }
    const updated = await order.save();
    const populated = await updated.populate([
      { path: 'shop', select: 'name address' },
      { path: 'user', select: 'name email' },
    ]);

    // Notify user via socket
    const io = req.app.get('io');
    if (io) {
      io.to(`user_${order.user}`).emit('order_update', populated);
    }

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single order
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('shop', 'name address image phone')
      .populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
