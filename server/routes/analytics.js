const express = require('express');
const Order = require('../models/Order');
const { protect, ownerOnly } = require('../middleware/auth');
const router = express.Router();

// Get shop analytics (owner)
router.get('/:shopId', protect, ownerOnly, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayOrders = await Order.countDocuments({
      shop: req.params.shopId,
      createdAt: { $gte: today },
    });

    const todayRevenue = await Order.aggregate([
      {
        $match: {
          shop: require('mongoose').Types.ObjectId.createFromHexString(req.params.shopId),
          createdAt: { $gte: today },
          paymentStatus: 'paid',
        },
      },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    const totalOrders = await Order.countDocuments({ shop: req.params.shopId });

    const totalRevenue = await Order.aggregate([
      {
        $match: {
          shop: require('mongoose').Types.ObjectId.createFromHexString(req.params.shopId),
          paymentStatus: 'paid',
        },
      },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    const pendingOrders = await Order.countDocuments({
      shop: req.params.shopId,
      status: { $in: ['pending', 'accepted', 'preparing'] },
    });

    res.json({
      todayOrders,
      todayRevenue: todayRevenue[0]?.total || 0,
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      pendingOrders,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
