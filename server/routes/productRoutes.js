import { Router } from "express";
import {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  listCategories,
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/auth.js";

const router = Router();

// list categories BEFORE :id to avoid route clash
router.get("/categories", listCategories);

router.get("/", listProducts);
router.get("/:id", getProduct);

// admin only
router.post("/", protect, admin, createProduct);
router.put("/:id", protect, admin, updateProduct);
router.delete("/:id", protect, admin, deleteProduct);

export default router;
