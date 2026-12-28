export const formatPrice = (amount) =>
  "₹" + Number(amount || 0).toLocaleString("en-IN");

export const discountPercent = (price, mrp) =>
  mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

export const categoryEmoji = {
  Electronics: "🎧",
  Fashion: "👗",
  "Home & Kitchen": "🏠",
  Beauty: "💄",
  Sports: "⚽",
};

const categoryGradient = {
  Electronics: "linear-gradient(135deg, #dbeafe, #c7d2fe)",
  Fashion: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
  "Home & Kitchen": "linear-gradient(135deg, #fef3c7, #fde68a)",
  Beauty: "linear-gradient(135deg, #ede9fe, #ddd6fe)",
  Sports: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
};

export const gradientFor = (category) =>
  categoryGradient[category] || "linear-gradient(135deg, #e5e7eb, #d1d5db)";
