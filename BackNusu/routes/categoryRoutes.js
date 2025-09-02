// const express = require('express');
// const router = express.Router();
// const { 
//   upload, 
//   uploadCategoryImages, 
//   getCategoryImages 
// } = require('../controllers/categoryController');
// const { protect, admin } = require('../middlewares/authMiddleware');

// // router.route('/')
// //   .post(
// //     //  protect,              
// //     //     // admin,                 
// //     upload,                
// //     uploadCategoryImages   
// //     )
// //   .get(getCategoryImages);



// router.route('/update')
//   .post(
//     upload,
//     updateCategoryImages
//   );

//   router.route('/')
//   .get(getCategoryImages)



// module.exports = router;





const express = require('express');
const router = express.Router();
const { 
  uploadReplace,
  uploadUpdate,
  uploadCategoryImages,
  updateCategoryImages,
  getCategoryImages
} = require('../controllers/categoryController');

// Full-replace endpoint
router.route('/')
  .post(uploadReplace, uploadCategoryImages)
  .get(getCategoryImages);

// Partial-update endpoint
router.route('/update')
  .post(uploadUpdate, updateCategoryImages);

module.exports = router;