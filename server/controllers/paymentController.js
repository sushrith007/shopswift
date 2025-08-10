import Stripe from "stripe";
import asyncHandler from "../middleware/asyncHandler.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = asyncHandler(async (req, res) => {
  // Expect: items [{name, price, qty}], currency from env
  const { items } = req.body;
  const amount = Math.max(
    50, // min 50 cents to avoid 0
    items.reduce((sum, it) => sum + Math.round(it.price * 100) * it.qty, 0)
  );

  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: process.env.CURRENCY || "usd",
    automatic_payment_methods: { enabled: true },
  });

  res.json({
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id,
    amount
  });
});
