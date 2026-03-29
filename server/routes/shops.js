const express = require('express');
const Shop = require('../models/Shop');
const MenuItem = require('../models/MenuItem');
const { protect, ownerOnly } = require('../middleware/auth');
const router = express.Router();

// Get all shops (public)
router.get('/', async (req, res) => {
  try {
    const shops = await Shop.find().populate('owner', 'name');
    res.json(shops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single shop with menu
router.get('/:id', async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id).populate('owner', 'name');
    if (!shop) return res.status(404).json({ message: 'Shop not found' });
    const menuItems = await MenuItem.find({ shop: shop._id });
    res.json({ shop, menuItems });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create shop (owner only)
router.post('/', protect, ownerOnly, async (req, res) => {
  try {
    const shop = await Shop.create({ ...req.body, owner: req.user._id });
    res.status(201).json(shop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update shop
router.put('/:id', protect, ownerOnly, async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) return res.status(404).json({ message: 'Shop not found' });
    if (shop.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    Object.assign(shop, req.body);
    const updated = await shop.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Toggle shop open/closed
router.patch('/:id/toggle', protect, ownerOnly, async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) return res.status(404).json({ message: 'Shop not found' });
    if (shop.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    shop.isOpen = !shop.isOpen;
    const updated = await shop.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get owner's shop
router.get('/owner/my-shop', protect, ownerOnly, async (req, res) => {
  try {
    const shop = await Shop.findOne({ owner: req.user._id });
    if (!shop) return res.status(404).json({ message: 'No shop found. Create one first.' });
    const menuItems = await MenuItem.find({ shop: shop._id });
    res.json({ shop, menuItems });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
