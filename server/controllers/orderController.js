// server/controllers/orderController.js
import asyncHandler from "../middleware/asyncHandler.js";
import Order from "../models/Order.js";

export const createOrder = asyncHandler(async (req, res) => {
  const { items = [], subtotal = 0, shipping = {}, payment } = req.body;

  if (!items.length) {
    res.status(400);
    throw new Error("No order items");
  }

  // derive paymentStatus from payment.status
  let paymentStatus = "pending";
  if (payment?.status === "succeeded") paymentStatus = "paid";
  else if (payment?.status === "processing" || payment?.status === "requires_capture") paymentStatus = "processing";
  else if (payment?.status === "failed" || payment?.status === "canceled") paymentStatus = "failed";

  const order = await Order.create({
    user: req.user._id,
    items,
    subtotal,
    shipping,
    payment,
    paymentStatus,
    stripePaymentIntentId: payment?.id || null,
  });

  res.status(201).json({ order });
});

export const myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 });
  res.json({ orders });
});

// (admin) list all orders
export const listOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({})
    .populate("user", "name email")
    .sort({ createdAt: -1 });
  res.json({ orders });
});
