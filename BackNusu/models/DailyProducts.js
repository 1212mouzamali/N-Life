const mongoose = require('mongoose');

const DailyProductsSchema = new mongoose.Schema({
    dailyName: String,
    dailyId: Number,
    totalProducts: Number,
    totalQuantity:String,
    unitsSold: Number,   
    images: [String], // Array of image URLs
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DailyProducts', DailyProductsSchema);