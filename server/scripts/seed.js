import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

const products = [
  {
    name: "Smart Watch X1",
    slug: "smart-watch-x1",
    description: "Water-resistant, heart-rate monitor, notifications",
    price: 79.99,
    category: "Wearables",
    brand: "SwiftTech",
    images: [],
    inStock: 50,
    tags: ["watch", "fitness", "bluetooth"]
  },
  {
    name: "Wireless Earbuds Pro",
    slug: "wireless-earbuds-pro",
    description: "ENC mic, 24h battery with case",
    price: 59.5,
    category: "Audio",
    brand: "SwiftSound",
    images: [],
    inStock: 120,
    tags: ["earbuds", "audio"]
  }
];

const admin = {
  name: "Admin",
  email: "admin@shopswift.dev",
  password: "Admin@123",
  role: "admin"
};

(async () => {
  await connectDB();
  await Product.deleteMany({});
  await User.deleteMany({});

  await User.create(admin);
  await Product.insertMany(products);
  console.log("✅ Seeded admin + products");
  await mongoose.connection.close();
})();
