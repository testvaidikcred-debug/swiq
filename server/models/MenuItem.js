const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  image: { type: String, default: '' },
  category: { type: String, default: 'General' },
  isAvailable: { type: Boolean, default: true },
  prepTime: { type: Number, default: 15 }, // minutes
  shop: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  isVeg: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', menuItemSchema);
