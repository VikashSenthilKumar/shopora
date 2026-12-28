const jwt = require("jsonwebtoken");
const User = require("../models/User");

// 1) protect: the user must be logged in
const protect = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not logged in" });
  }

  try {
    const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    req.user = user; // available in the next functions
    next();
  } catch (err) {
    res.status(401).json({ message: "Session expired, please login again" });
  }
};

// 2) adminOnly: the user must also be an admin (use after protect)
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  res.status(403).json({ message: "Admin access only" });
};

module.exports = { protect, adminOnly };
