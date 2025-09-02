const mongoose = require('mongoose');

const BrandProductsSchema = new mongoose.Schema({
  brandName: String,
  brandId: Number,
  totalProducts: Number,
  totalQuantity: Number,
  unitsSold: Number,
  totalSales: Number,
  images: [String], // Array of image URLs
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BrandProducts', BrandProductsSchema);