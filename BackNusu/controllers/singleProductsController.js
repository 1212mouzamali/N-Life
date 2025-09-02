const multer = require('multer');
const path = require('path');
const fs = require('fs');
const singleProducts = require('../models/singleProducts');

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/singleProducts');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `singleProducts-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Create upload middleware
const upload = multer({ storage }).array('variantImages');

// Create single product

const createsingleProducts = async (req, res) => {
  try {
    const imageUrls = req.files.map(file =>
      `/uploads/singleProducts/${file.filename}`
    );

    const {
      brandName, rating, reviews, productName, productPrice, bulletName,
      productOverview, howToUse, healthNotes, specifications,
      category, brand, filterFlavor, goals, gender,
      titleName,
      nutritionFacts,
      productBehave,
      size, flavor, originalPrice, discountPrice, memberPrice, quantity,
      offerendDate, offerdiscountPrice, offermemberPrice
    } = req.body;

    // Helper function to safely parse numbers
    const parseNumber = (value, defaultValue = 0) => {
      if (value === '' || value === undefined || value === null) return defaultValue;
      const num = parseFloat(value);
      return isNaN(num) ? defaultValue : num;
    };

    const newSingleProducts = new singleProducts({
      brandName,
      rating: parseNumber(rating),
      reviews: parseNumber(reviews),
      productName,
      productPrice: parseNumber(productPrice),
      bulletName,
      productOverview,
      howToUse,
      healthNotes,
      specifications,
      category,
      brand,
      titleName,
      nutritionFacts,
      filterFlavor,
      goals,
      gender,
      productBehave,
      variants: [{
        images: imageUrls,
        size,
        flavor,
        originalPrice: parseNumber(originalPrice),
        discountPrice: parseNumber(discountPrice),
        memberPrice: parseNumber(memberPrice),
        quantity: parseNumber(quantity),
        offerendDate: offerendDate || null,
        offerdiscountPrice: parseNumber(offerdiscountPrice),
        offermemberPrice: parseNumber(offermemberPrice)
      }]
    });

    await newSingleProducts.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product: newSingleProducts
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



const getsingleProducts = async (req, res) => {
  try {
    const products = await singleProducts.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};
const deleteSingleProduct = async (req, res) => {
  try {
    const product = await singleProducts.findByIdAndDelete(req.params.id);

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
const getSingleProductById = async (req, res) => {
  try {
    const product = await singleProducts.findById(req.params.id);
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

const updateSingleProduct = async (req, res) => {
  try {
    const { variant } = req.body;
    const product = await singleProducts.findById(req.params.id);
    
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
  deleteSingleProduct,
  createsingleProducts,
  getSingleProductById,
  getsingleProducts,
  updateSingleProduct
};




