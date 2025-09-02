const multer = require('multer');
const path = require('path');
const fs = require('fs');
const BrandProducts = require('../models/BrandProducts');

// Configure storage
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/brandProducts');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `brand-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Updated upload middleware to match frontend
const upload = multer({ 
    storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
}).array('images', 10); // Accept up to 10 files in 'images' field

const createBrandProducts = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one image is required'
      });
    }

    const imageUrls = req.files.map(file => 
      `/uploads/brandProducts/${file.filename}`
    );

    const brandProduct = new BrandProducts({
      brandName: req.body.brandName,
       brandId: req.body. brandId,
      totalProducts: parseInt(req.body.totalProducts) || 0,
      totalQuantity: parseInt(req.body.totalQuantity) || 0,
      unitsSold: parseInt(req.body.unitsSold) || 0,
      totalSales: parseFloat(req.body.totalSales) || 0,
      images: imageUrls
    });

    await brandProduct.save();

    res.status(201).json({
      success: true,
      message: 'Brand created successfully',
      brand: brandProduct
    });

  } catch (error) {
    console.error('Error creating brand:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};



const getBrandProducts = async (req, res) => {
  try {
    const brands = await BrandProducts.find().sort({ createdAt: -1 });
    res.status(200).json(brands);
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = {
  upload,
  createBrandProducts,
  getBrandProducts
};