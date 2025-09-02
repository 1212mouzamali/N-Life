// routes/productRoutes.js
const express = require("express");
const router = express.Router();
const SingleProduct = require("../models/SingleProduct");

// Search products by name or brand
router.get("/api/products/search", async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({ error: "Search query is required" });
    }

    const results = await SingleProduct.find({
      $or: [
        { productName: { $regex: query, $options: "i" } },
        { brandName: { $regex: query, $options: "i" } }
      ]
    }).limit(10); // Limit for dropdown

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;