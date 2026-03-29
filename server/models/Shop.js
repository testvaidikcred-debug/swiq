const mongoose = require('mongoose');

const shopSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  address: { type: String, required: true },
  phone: { type: String, default: '' },
  image: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isOpen: { type: Boolean, default: true },
  rating: { type: Number, default: 4.0 },
  cuisine: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Shop', shopSchema);
