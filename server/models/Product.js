import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String, index: true },
    brand: { type: String },
    images: [{ type: String }],
    inStock: { type: Number, default: 0 },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
