const Checkout = require('../models/checkoutModel');

const User = require('../models/User'); // Assuming you have a User model

exports.saveCheckoutData = async (req, res) => {
  try {
    const checkoutData = req.body;
    const newCheckout = new Checkout(checkoutData);
    await newCheckout.save();
    res.status(201).json({ message: 'Checkout data saved successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.getCheckoutData = async (req, res) => {
  try {
    const orders = await Checkout.find().sort({ createdAt: -1 }); // Get all orders, newest first
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    await Checkout.findByIdAndDelete(id);
    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateTrackingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updatedOrder = await Checkout.findByIdAndUpdate(
      id,
      { trackingStatus: status },
      { new: true }
    );
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Checkout.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.saveCheckoutData = async (req, res) => {
  try {
    const checkoutData = req.body;
    
    // Check if this purchase includes a membership
    const hasMembership = checkoutData.cart.some(item => item.isMembership);
    
    if (hasMembership) {
      checkoutData.membership = true;
      
      // Update user membership status if user is logged in
      // This assumes you have user authentication implemented
      if (checkoutData.email) {
        await User.findOneAndUpdate(
          { email: checkoutData.email },
          { membership: true, membershipDate: new Date() }
        );
      }
    }
    
    const newCheckout = new Checkout(checkoutData);
    await newCheckout.save();
    res.status(201).json({ message: 'Checkout data saved successfully', membership: hasMembership });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Other controller methods remain the same...