// server/models/Order.js
import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: String,
    price: Number,
    qty: Number,
    image: String,
  },
  { _id: false }
);

const shippingSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    address: String,
    city: String,
    zip: String,
  },
  { _id: false }
);

const paymentSchema = new mongoose.Schema(
  {
    id: String,         // Stripe PaymentIntent id
    status: String,     // succeeded | processing | requires_capture | ...
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: { type: [orderItemSchema], default: [] },
    subtotal: { type: Number, required: true },
    shipping: shippingSchema,               // <-- matches client payload
    payment: paymentSchema,                 // <-- matches client payload
    paymentStatus: {
      type: String,
      enum: ["pending", "processing", "paid", "failed"],
      default: "pending",
    },
    stripePaymentIntentId: String,          // convenience copy of payment.id if present
  },
  { timestamps: true }
);

// Optional: keep a computed total in case of taxes/shipping later
orderSchema.virtual("total").get(function () {
  return this.subtotal; // extend later (tax, shipping, discounts)
});

orderSchema.set("toJSON", { virtuals: true });
orderSchema.set("toObject", { virtuals: true });

export default mongoose.model("Order", orderSchema);
