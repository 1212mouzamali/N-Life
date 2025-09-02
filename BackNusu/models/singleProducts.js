const mongoose = require('mongoose');

const singleProductsSchema = new mongoose.Schema({
  brandName: String,
  rating: Number,
  reviews: Number,
  productName: String,
  productPrice: Number,
  bulletName: String,
  productOverview: String,
  howToUse: String,
  titleName: String,
  nutritionFacts: String,
  healthNotes: String,
  specifications: String,
  category: String,
  brand: String,
  filterFlavor: String,
  goals: String,
  gender: String,
  productBehave: String,
  variants: [{
    images: [String],
    size: String,
    flavor: String,
    originalPrice: Number,
    discountPrice: Number,
    memberPrice: Number,
    quantity: Number,
    offerendDate: Number,
    offerdiscountPrice: Number,
    offermemberPrice: Number
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('singleProducts', singleProductsSchema);