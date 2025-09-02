const mongoose = require('mongoose');

const CategoryProductsSchema = new mongoose.Schema({
  categoryName: String,
  categoryId: String,
  totalProducts: String,
  totalQuantity: String,
  unitsSold: String,
  totalSales: String,
  images: [String], // Array of image URLs
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CategoryProducts', CategoryProductsSchema);