// server/routes/orderRoutes.js
import { Router } from "express";
import { protect, admin } from "../middleware/auth.js";
import { createOrder, myOrders, listOrders } from "../controllers/orderController.js";

const router = Router();

// user routes
router.post("/", protect, createOrder);
router.get("/my", protect, myOrders);

// admin routes
router.get("/", protect, admin, listOrders);

export default router;
