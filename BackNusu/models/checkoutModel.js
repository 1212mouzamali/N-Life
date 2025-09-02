const mongoose = require('mongoose');

const checkoutSchema = new mongoose.Schema({
  email: String,
  sendNews: Boolean,
  firstName: String,
  lastName: String,
  address: String,
  apartment: String,
  country: String,
  city: String,
  streetAddress: String,
  phone: String,
  cart: Array,
  subtotal: Number,
  tax: Number,
  total: Number,
  paymentStatus: {
    type: String,
    default: 'succeeded'
  },
  trackingStatus: {
    type: Number,
    default: 0
  },
  membership: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Checkout', checkoutSchema);