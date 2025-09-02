// const express = require('express');
// const router = express.Router();
// const SingleProduct = require('../models/singleProducts'); // Adjust path as needed
// const ComboProduct = require('../models/ComboProducts'); // Adjust path as needed

// router.get('/', async (req, res) => {
//   const { q } = req.query;
  
//   try {
//     const singleProducts = await SingleProduct.find({
//       $or: [
//         { productName: { $regex: q, $options: 'i' } },
//         { brandName: { $regex: q, $options: 'i' } }
//       ]
//     }).limit(5);

//     const comboProducts = await ComboProduct.find({
//       $or: [
//         { productName: { $regex: q, $options: 'i' } },
//         { brandName: { $regex: q, $options: 'i' } }
//       ]
//     }).limit(5);

//     const results = [
//       ...singleProducts.map(p => ({ ...p._doc, type: 'single' })),
//       ...comboProducts.map(p => ({ ...p._doc, type: 'combo' }))
//     ];

//     res.json(results.slice(0, 10));
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// module.exports = router;




const express = require('express');
const router = express.Router();
const SingleProduct = require('../models/singleProducts');
const ComboProduct = require('../models/ComboProducts');

router.get('/', async (req, res) => {
  const { q } = req.query;
  
  try {
    const singleProducts = await SingleProduct.find({
      $or: [
        { productName: { $regex: q, $options: 'i' } },
        { brandName: { $regex: q, $options: 'i' } }
      ]
    }).limit(5);

    const comboProducts = await ComboProduct.find({
      $or: [
        { productName: { $regex: q, $options: 'i' } },
        { brandName: { $regex: q, $options: 'i' } }
      ]
    }).limit(5);

    const results = [
      ...singleProducts.map(p => ({
        ...p._doc,
        type: 'single',
        // Get first image from first variant
        image: p.variants[0]?.images[0] || null
      })),
      ...comboProducts.map(p => ({
        ...p._doc,
        type: 'combo',
        // Get first image from first variant
        image: p.variants[0]?.images[0] || null
      }))
    ];

    res.json(results.slice(0, 10));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;