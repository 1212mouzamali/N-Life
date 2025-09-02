const multer = require('multer');
const path = require('path');
const fs = require('fs');
const DailyProducts = require('../models/DailyProducts');

// Configure storage
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/dailyProducts');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `daily-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Updated upload middleware to match frontend
const upload = multer({ 
    storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
}).array('images', 10); // Accept up to 10 files in 'images' field

const createDailyProducts = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one image is required'
      });
    }

    const imageUrls = req.files.map(file => 
      `/uploads/dailyProducts/${file.filename}`
    );

    const dailyProduct = new DailyProducts({
      dailyName: req.body.dailyName,
      dailyId: req.body. dailyId,
      totalProducts: parseInt(req.body.totalProducts) || 0,
      totalQuantity: req.body.totalQuantity,
      unitsSold: parseInt(req.body.unitsSold) || 0,
      images: imageUrls
    });

    await dailyProduct.save();

    res.status(201).json({
      success: true,
      message: 'Daily created successfully',
      daily: dailyProduct
    });

  } catch (error) {
    console.error('Error creating daily:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};



const getDailyProducts = async (req, res) => {
  try {
    const daily = await DailyProducts.find().sort({ createdAt: -1 });
    res.status(200).json(daily);
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = {
  upload,
  createDailyProducts,
  getDailyProducts
};