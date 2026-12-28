// Run with: npm run create-admin
// Creates (or resets) the admin account for your store.
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const ADMIN_NAME = "Shopora Admin";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@shopora.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin@123";

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    const existing = await User.findOne({ email: ADMIN_EMAIL });

    if (existing) {
      existing.password = hashed;
      existing.role = "admin";
      await existing.save();
      console.log("Admin account updated.");
    } else {
      await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: hashed, role: "admin" });
      console.log("Admin account created.");
    }

    console.log(`Admin email:    ${ADMIN_EMAIL}`);
    console.log(`Admin password: ${ADMIN_PASSWORD}`);
  } catch (err) {
    console.error("Failed:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
})();
