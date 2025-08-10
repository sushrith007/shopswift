// server/seed.js
import "dotenv/config";
import mongoose from "mongoose";
import Product from "./models/Product.js";

// Categories (strings) used by Product.category
const categories = [
  "Electronics",
  "Wearables",
  "Home Gadgets",
  "Smart Kitchen",
  "Eco Devices",
  "Fitness Tech",
];

const slugify = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

const buildProducts = () => {
  const records = [];
  categories.forEach((cat, i) => {
    const catSlug = slugify(cat);
    for (let j = 1; j <= 10; j++) {
      const name = `${cat} Product ${j}`;
      const price = Number(((i + 1) * (j + 1) * 7.5 + 19.99).toFixed(2));
      records.push({
        name,
        slug: slugify(`${cat}-${name}-${j}`),
        description: `Premium ${cat.toLowerCase()} item (#${j}) with modern features.`,
        price,
        category: cat, // keep as string for filtering
        brand: "ShopSwift",
        images: [`/assets/products/${catSlug}-${j}.jpg`],
        inStock: 25,
        tags: [catSlug],
      });
    }
  });
  return records;
};

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const data = buildProducts();

    await Product.deleteMany({});
    await Product.insertMany(data);

    console.log(`✅ Inserted ${data.length} products across ${categories.length} categories.`);
    process.exit(0);
  } catch (e) {
    console.error("❌ Seed error:", e);
    process.exit(1);
  }
})();
