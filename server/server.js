import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Resolve __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Security & parsing
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }, // allow cross-origin images (client + API on different hosts)
    crossOriginEmbedderPolicy: false, // relax in dev to avoid COEP issues
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

// CORS (localhost, *.vercel.app previews, and any explicit domains in CLIENT_URL)
app.use(
  cors({
    origin: (origin, cb) => {
      const allowed =
        process.env.CLIENT_URL?.split(",").map(s => s.trim()).filter(Boolean) || [];
      const isLocal = origin?.startsWith("http://localhost");

      let isVercel = false;
      if (origin) {
        try {
          const host = new URL(origin).hostname;
          // allows all Vercel preview URLs like https://<branch>--<proj>.vercel.app
          isVercel = host.endsWith(".vercel.app");
        } catch {
          // ignore parse errors
        }
      }

      if (!origin || isLocal || isVercel || allowed.includes(origin)) {
        return cb(null, true);
      }
      return cb(new Error("CORS blocked"));
    },
    credentials: true,
  })
);

// Static assets (product images, etc.)
app.use("/assets", express.static(path.join(__dirname, "public", "assets")));

// Health
app.get("/health", (req, res) =>
  res.json({ ok: true, time: new Date().toISOString() })
);

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);

// Errors
app.use(notFound);
app.use(errorHandler);

// Start
const PORT = process.env.PORT || 5051;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(
      `== ShopSwift API running on port ${PORT} (env: ${process.env.NODE_ENV || "dev"})`
    );
  });
});
