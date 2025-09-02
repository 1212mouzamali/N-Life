// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');
// const CategoryImage = require('../models/categoryImage');

// // 1. Configure Multer separately
// const storage = multer.diskStorage({
//   destination: function(req, file, cb) {
//     const dir = path.join(__dirname, '../public/uploads/categories');
//     fs.mkdirSync(dir, { recursive: true });
//     cb(null, dir);
//   },
//   filename: function(req, file, cb) {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     cb(null, `category-${uniqueSuffix}${path.extname(file.originalname)}`);
//   }
// });

// // 2. Create the upload middleware
// const upload = multer({ storage }).array('categoryImages'); // Handle multiple files

// // 3. Controller function
// const uploadCategoryImages = async (req, res) => {
//   try {
//     // Get positions from body
//     const positions = req.body.positions || [];
    
//     // Clear existing images
//     await CategoryImage.deleteMany({});
    
//     // Process uploaded files
//     const savedImages = await Promise.all(
//       req.files.map(async (file, index) => {
//         return await CategoryImage.create({
//           position: positions[index] || index,
//           imageUrl: `/uploads/categories/${file.filename}`
//         });
//       })
//     );
    
//     res.status(200).json({ success: true, images: savedImages });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: 'Upload failed' });
//   }
// };

// // 4. Get images function
// const getCategoryImages = async (req, res) => {
//   try {
//     const images = await CategoryImage.find().sort('position');
//     res.status(200).json({ success: true, images });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: 'Fetch failed' });
//   }
// };

// module.exports = {
//   upload,                // Multer middleware
//   uploadCategoryImages,  // Controller function
//   getCategoryImages
// };



const multer = require('multer');
const path = require('path');
const fs = require('fs');
const CategoryImage = require('../models/categoryImage');

// Configure storage
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    const dir = path.join(__dirname, '../public/uploads/categories');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `category-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Middleware for full-replace operation
const uploadReplace = multer({ storage }).array('categoryImages');

// Middleware for partial-update operation
const uploadUpdate = multer({ storage }).fields([
  { name: 'images', maxCount: 9 }
]);

// Full-replace controller
const uploadCategoryImages = async (req, res) => {
  try {
    // Delete all existing records and files
    const existingImages = await CategoryImage.find({});
    await Promise.all(existingImages.map(async (image) => {
      const filePath = path.join(__dirname, '../public', image.imageUrl);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }));
    await CategoryImage.deleteMany({});
    
    // Process new uploads
    const savedImages = await Promise.all(
      req.files.map(async (file, index) => {
        return await CategoryImage.create({
          position: index,
          imageUrl: `/uploads/categories/${file.filename}`
        });
      })
    );
    
    res.status(200).json({ success: true, images: savedImages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Upload failed' });
  }
};

// Partial-update controller
const updateCategoryImages = async (req, res) => {
  try {
    // Process removals
    const removals = JSON.parse(req.body.removals || '[]');
    await Promise.all(removals.map(async position => {
      const existing = await CategoryImage.findOne({ position });
      if (existing) {
        // Delete physical file
        const filePath = path.join(__dirname, '../public', existing.imageUrl);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
        // Delete database record
        await CategoryImage.deleteOne({ _id: existing._id });
      }
    }));

    // Process updates
    const positions = JSON.parse(req.body.positions || '[]');
    const files = req.files['images'] || [];
    
    if (files.length !== positions.length) {
      return res.status(400).json({ 
        success: false, 
        message: 'Mismatched files and positions count' 
      });
    }
    
    await Promise.all(files.map(async (file, index) => {
      const position = positions[index];
      const existing = await CategoryImage.findOne({ position });
      
      // Delete existing file if it exists
      if (existing) {
        const oldPath = path.join(__dirname, '../public', existing.imageUrl);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }
      
      // Create/update record
      const imageUrl = `/uploads/categories/${file.filename}`;
      await CategoryImage.findOneAndUpdate(
        { position },
        { imageUrl },
        { upsert: true, new: true }
      );
    }));

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Update failed' });
  }
};

// Get images controller
const getCategoryImages = async (req, res) => {
  try {
    const images = await CategoryImage.find().sort('position');
    res.status(200).json({ success: true, images });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Fetch failed' });
  }
};

module.exports = {
  uploadReplace,
  uploadUpdate,
  uploadCategoryImages,
  updateCategoryImages,
  getCategoryImages
};