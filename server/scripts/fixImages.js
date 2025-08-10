// server/scripts/fixImages.js
import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

const slugify = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    // Get all categories from your existing products
    const categories = await Product.distinct('category');
    let totalUpdated = 0;

    for (const cat of categories) {
      const catSlug = slugify(cat);
      // Get products in this category in stable order
      const prods = await Product.find({ category: cat }).sort({ createdAt: 1, _id: 1 });

      for (let i = 0; i < prods.length; i++) {
        const p = prods[i];
        if (!p.images || p.images.length === 0) {
          // Assign image by index (1-based)
          const img = `/assets/products/${catSlug}-${(i % 10) + 1}.jpg`;
          p.images = [img];
          await p.save();
          totalUpdated++;
        }
      }
    }

    console.log(`✅ Updated ${totalUpdated} products with local images.`);
    process.exit(0);
  } catch (e) {
    console.error('❌ fixImages error:', e);
    process.exit(1);
  }
})();
