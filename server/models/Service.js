const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  serviceId: { type: String, required: true, unique: true, trim: true },
  category: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true },
  minPrice: { type: Number, required: true, min: 0 },
  maxPrice: { type: Number, required: true, min: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
