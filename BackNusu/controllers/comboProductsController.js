const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ComboProducts = require('../models/ComboProducts');

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/comboProducts');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `comboProducts-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Create upload middleware
const upload = multer({ storage }).array('variantImages');

// Create combo product
const createComboProducts = async (req, res) => {
  try {
    // Process uploaded images
    const imageUrls = req.files.map(file =>
      `/uploads/comboProducts/${file.filename}`
    );

    // Extract form data
    const {
      brandName, rating, reviews, productName, comboCount,
      productOverview, howToUse, healthNotes, specifications,
      category, brand, filterFlavor, goals, gender,
      size, flavor, originalPrice, discountPrice, memberPrice, quantity
    } = req.body;

    // Create combo product
    const comboProducts = new ComboProducts({
      brandName,
      rating: parseFloat(rating),
      reviews: parseInt(reviews),
      productName,
      comboCount,

      productOverview,
      howToUse,
      healthNotes,
      specifications,
      category,
      brand,
      filterFlavor,
      goals,
      gender,
      variants: [{
        images: imageUrls,
        size,
        flavor,
        originalPrice: parseFloat(originalPrice),
        discountPrice: parseFloat(discountPrice),
        memberPrice: parseFloat(memberPrice),
        quantity: parseInt(quantity)
      }]
    });

    // Save to database
    await comboProducts.save();

    res.status(201).json({
      success: true,
      message: 'Combo product created successfully',
      product: comboProducts
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};



const getComboProducts = async (req, res) => {
  try {
    const products = await ComboProducts.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};


const deleteComboProduct = async (req, res) => {
  try {
    const product = await ComboProducts.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Optional: Delete associated images
    product.variants.forEach(variant => {
      variant.images.forEach(image => {
        const imagePath = path.join(__dirname, '../public', image);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      });
    });

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};
// Add this new function to your controller
const getComboProductById = async (req, res) => {
  try {
    const product = await ComboProducts.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const updateComboProduct = async (req, res) => {
  try {
    const { variant } = req.body;
    const product = await ComboProducts.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    // Update the first variant
    if (product.variants.length > 0) {
      product.variants[0] = {
        ...product.variants[0].toObject(),
        ...variant
      };
    }
    
    await product.save();
    
    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = {
  upload,
  deleteComboProduct,
  createComboProducts,
  getComboProductById,
  getComboProducts,
  updateComboProduct
};