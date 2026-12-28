// Run with: npm run seed
// Deletes all products and adds 20 sample ones.
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  // ---------- Electronics ----------
  { name: "Aero Wireless Headphones", brand: "SoundNest", category: "Electronics", emoji: "🎧", price: 2499, mrp: 3999, stock: 45, rating: 4.5, numReviews: 1280, featured: true,
    description: "Over-ear Bluetooth headphones with active noise reduction, deep bass and up to 30 hours of battery life. Soft ear cushions for all-day comfort." },
  { name: "Pulse Smartwatch Series 5", brand: "FitPulse", category: "Electronics", emoji: "⌚", price: 3499, mrp: 5999, stock: 30, rating: 4.3, numReviews: 860, featured: false,
    description: "1.8 inch AMOLED display, heart rate and sleep tracking, 100+ sports modes and 7 day battery life. Water resistant." },
  { name: "Nova 20000mAh Power Bank", brand: "VoltX", category: "Electronics", emoji: "🔋", price: 1299, mrp: 1999, stock: 80, rating: 4.4, numReviews: 2100, featured: true,
    description: "Fast charging power bank with dual USB output and Type-C input. Charges a phone up to 5 times on a single charge." },
  { name: "Orbit Bluetooth Speaker", brand: "SoundNest", category: "Electronics", emoji: "🔊", price: 1999, mrp: 2999, stock: 25, rating: 4.2, numReviews: 640, featured: false,
    description: "Portable 20W speaker with 360 degree sound, splash proof body and 12 hours of playtime." },

  // ---------- Fashion ----------
  { name: "Classic Denim Jacket", brand: "UrbanThread", category: "Fashion", emoji: "🧥", price: 2199, mrp: 3499, stock: 18, rating: 4.1, numReviews: 410, featured: false,
    description: "Timeless slim-fit denim jacket made from soft, durable cotton. Easy to pair with anything in your wardrobe." },
  { name: "Everyday Cotton T-Shirt (Pack of 2)", brand: "UrbanThread", category: "Fashion", emoji: "👕", price: 799, mrp: 1299, stock: 120, rating: 4.4, numReviews: 3200, featured: false,
    description: "Breathable 100% cotton round neck t-shirts. Comfortable regular fit that stays soft after every wash." },
  { name: "Urban Runner Sneakers", brand: "StrideX", category: "Fashion", emoji: "👟", price: 2999, mrp: 4999, stock: 35, rating: 4.6, numReviews: 1500, featured: true,
    description: "Lightweight sneakers with a cushioned sole and breathable mesh upper. Made for daily walks and light runs." },
  { name: "Leather Crossbody Bag", brand: "Verona", category: "Fashion", emoji: "👜", price: 1799, mrp: 2799, stock: 22, rating: 4.3, numReviews: 520, featured: false,
    description: "Compact faux leather crossbody bag with an adjustable strap, secure zip and multiple inner pockets." },

  // ---------- Home & Kitchen ----------
  { name: "Smart LED Desk Lamp", brand: "Lumio", category: "Home & Kitchen", emoji: "💡", price: 1199, mrp: 1799, stock: 50, rating: 4.5, numReviews: 730, featured: false,
    description: "Touch control desk lamp with 3 colour modes, 5 brightness levels and a USB charging port. Eye-care light." },
  { name: "Stainless Steel Water Bottle 1L", brand: "HydroPure", category: "Home & Kitchen", emoji: "🥤", price: 699, mrp: 999, stock: 150, rating: 4.6, numReviews: 4100, featured: true,
    description: "Double wall insulated bottle that keeps drinks cold for 24 hours and hot for 12 hours. Leak proof lid." },
  { name: "Non-Stick Cookware Set (5 pcs)", brand: "ChefMate", category: "Home & Kitchen", emoji: "🍳", price: 2499, mrp: 4299, stock: 14, rating: 4.2, numReviews: 980, featured: false,
    description: "Five piece non-stick set with a fry pan, kadai, tawa, saucepan and lid. Works on gas and induction." },
  { name: "Ceramic Coffee Mug Set (4 pcs)", brand: "CozyHome", category: "Home & Kitchen", emoji: "☕", price: 899, mrp: 1499, stock: 60, rating: 4.4, numReviews: 670, featured: false,
    description: "Set of four 300ml ceramic mugs with a glossy finish. Microwave and dishwasher safe." },

  // ---------- Beauty ----------
  { name: "Vitamin C Face Serum", brand: "GlowLab", category: "Beauty", emoji: "✨", price: 599, mrp: 999, stock: 90, rating: 4.3, numReviews: 1900, featured: false,
    description: "Lightweight serum with 10% Vitamin C and hyaluronic acid for brighter, smoother and more even looking skin." },
  { name: "Herbal Shampoo 500ml", brand: "PureLeaf", category: "Beauty", emoji: "🌿", price: 449, mrp: 699, stock: 110, rating: 4.1, numReviews: 860, featured: false,
    description: "Sulphate free shampoo with amla, shikakai and aloe vera. Gently cleans and strengthens hair." },
  { name: "Matte Lipstick Trio", brand: "Rosette", category: "Beauty", emoji: "💄", price: 799, mrp: 1299, stock: 40, rating: 4.5, numReviews: 1340, featured: true,
    description: "Three long-lasting matte lipsticks in everyday shades. Smooth, non-drying formula with rich colour." },
  { name: "Aroma Body Lotion 400ml", brand: "PureLeaf", category: "Beauty", emoji: "🧴", price: 549, mrp: 799, stock: 70, rating: 4.2, numReviews: 520, featured: false,
    description: "Deeply moisturising body lotion with shea butter and a calming lavender fragrance. Non-sticky finish." },

  // ---------- Sports ----------
  { name: "Pro Yoga Mat 6mm", brand: "FlexFit", category: "Sports", emoji: "🧘", price: 899, mrp: 1499, stock: 65, rating: 4.5, numReviews: 2200, featured: true,
    description: "Extra thick anti-slip yoga mat with a carry strap. Cushions your joints and gives a firm grip." },
  { name: "Adjustable Dumbbell Set", brand: "IronCore", category: "Sports", emoji: "🏋️", price: 3999, mrp: 5999, stock: 12, rating: 4.4, numReviews: 540, featured: false,
    description: "Adjustable dumbbell set up to 20kg with a secure locking system. Perfect for home workouts." },
  { name: "Training Football Size 5", brand: "StrideX", category: "Sports", emoji: "⚽", price: 799, mrp: 1199, stock: 55, rating: 4.3, numReviews: 770, featured: false,
    description: "Machine stitched football with a durable cover and great bounce, suitable for grass and turf." },
  { name: "Insulated Gym Backpack", brand: "FlexFit", category: "Sports", emoji: "🎒", price: 1499, mrp: 2299, stock: 28, rating: 4.2, numReviews: 430, featured: false,
    description: "Spacious backpack with a separate shoe compartment, laptop sleeve and water resistant fabric." },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log(`Done! ${products.length} products added.`);
  } catch (err) {
    console.error("Seed failed:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
})();
