const express = require("express");
const User = require("../models/User");
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Every route in this file is for admins only
router.use(protect, adminOnly);

// GET /api/admin/stats
router.get("/stats", async (req, res) => {
  try {
    const [totalProducts, totalUsers, lowStock, recentUsers] = await Promise.all([
      Product.countDocuments(),
      User.countDocuments({ role: "customer" }),
      Product.find({ stock: { $lte: 10 } }).sort({ stock: 1 }).limit(5).select("name stock emoji"),
      User.find().sort({ createdAt: -1 }).limit(5).select("name email role createdAt"),
    ]);

    res.json({ totalProducts, totalUsers, lowStock, recentUsers });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
