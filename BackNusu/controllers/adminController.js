const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

// Seed admins (run once)
exports.seedAdmins = async () => {
  const admins = [
    { email: 'nadya@nutritionsouq.com', password: 'alpha@nuli_123' },
    { email: 'abeer@nutritionsouq.com', password: 'alpha@nuli_123' },
    { email: 'faizaan@nutritionsouq.com', password: 'alpha@nuli_123' }
  ];

  for (const admin of admins) {
    const exists = await Admin.findOne({ email: admin.email });
    if (!exists) {
      await Admin.create(admin);
      console.log(`Created admin: ${admin.email}`);
    }
  }
};

// Login controller
exports.login = async (req, res) => {
  const { email, password, rememberMe } = req.body;
  
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: rememberMe ? '7d' : '1d' }
    );

    res.json({ 
      success: true,
      message: 'Login successful',
      token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Auth middleware
exports.requireAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'Authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};