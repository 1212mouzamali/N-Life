const multer = require('multer');
const path = require('path');
const fs = require('fs');
const CategoryProducts = require('../models/CategoryProducts');
// category Category
// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/categoryProducts');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `category-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Updated upload middleware to match frontend
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
}).array('images', 10); // Accept up to 10 files in 'images' field

const createCategoryProducts = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one image is required'
      });
    }

    const imageUrls = req.files.map(file =>
      `/uploads/categoryProducts/${file.filename}`
    );

    const categoryProduct = new CategoryProducts({
      categoryName: req.body.categoryName,
      categoryId: req.body.categoryId,
      totalProducts: req.body.totalProducts,
      totalQuantity: req.body.totalQuantity,
      unitsSold: req.body.unitsSold,
      totalSales: req.body.totalSales,
      images: imageUrls
    });

    await categoryProduct.save();

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      category: categoryProduct
    });

  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};



const getCategoryProducts = async (req, res) => {
  try {
    const category = await CategoryProducts.find().sort({ createdAt: -1 });
    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};



const deleteCategoryProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // First find the product to get the image paths
    const product = await CategoryProducts.findById(id);
    
    if (!product) {
      return res.status(404).json({ 
        success: false,
        message: 'Category product not found' 
      });
    }

    // Delete associated image files if they exist
    if (product.images && product.images.length > 0) {
      product.images.forEach(imagePath => {
        // Construct the full filesystem path
        const fullPath = path.join(__dirname, '../public', imagePath);
        
        // Check if file exists and delete it
        if (fs.existsSync(fullPath)) {
          fs.unlink(fullPath, (err) => {
            if (err) {
              console.error(`Error deleting image file ${fullPath}:`, err);
            } else {
              console.log(`Deleted image file: ${fullPath}`);
            }
          });
        }
      });
    }

    // Then delete the database record
    const deletedProduct = await CategoryProducts.findByIdAndDelete(id);
    
    res.status(200).json({ 
      success: true,
      message: 'Category product and associated images deleted successfully',
      deletedProduct
    });
  } catch (error) {
    console.error('Error deleting category product:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error deleting category product',
      error: error.message 
    });
  }
};


module.exports = {
  upload,
  createCategoryProducts,
  getCategoryProducts,
  deleteCategoryProduct
};