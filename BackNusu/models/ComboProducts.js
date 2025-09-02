const mongoose = require('mongoose');

const ComboProductsSchema = new mongoose.Schema({
  brandName: String,
  rating: Number,
  reviews: Number,
  productName: String,
  comboCount:Number,
  productOverview: String,
  howToUse: String,
  healthNotes: String,
  specifications: String,
  category: String,
  brand: String,
  filterFlavor: String,
  goals: String,
  gender: String,
  variants: [{
    images: [String],
    size: String,
    flavor: String,
    originalPrice: Number,
    discountPrice: Number,
    memberPrice: Number,
    quantity: Number
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ComboProducts', ComboProductsSchema);