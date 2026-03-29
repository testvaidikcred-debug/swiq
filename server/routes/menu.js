const express = require('express');
const MenuItem = require('../models/MenuItem');
const Shop = require('../models/Shop');
const { protect, ownerOnly } = require('../middleware/auth');
const router = express.Router();

// Get menu items for a shop
router.get('/shop/:shopId', async (req, res) => {
  try {
    const items = await MenuItem.find({ shop: req.params.shopId });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add menu item (owner)
router.post('/', protect, ownerOnly, async (req, res) => {
  try {
    const shop = await Shop.findOne({ owner: req.user._id });
    if (!shop) return res.status(404).json({ message: 'Create a shop first' });
    const item = await MenuItem.create({ ...req.body, shop: shop._id });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update menu item
router.put('/:id', protect, ownerOnly, async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    Object.assign(item, req.body);
    const updated = await item.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Toggle availability
router.patch('/:id/toggle', protect, ownerOnly, async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    item.isAvailable = !item.isAvailable;
    const updated = await item.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete menu item
router.delete('/:id', protect, ownerOnly, async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    await item.deleteOne();
    res.json({ message: 'Item removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
