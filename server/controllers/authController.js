import jwt from "jsonwebtoken";
import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/User.js";

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || "30d" });

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) {
    res.status(400);
    throw new Error("Email already registered");
  }
  const user = await User.create({ name, email, password, role: role === "admin" ? "admin" : "user" });
  const token = signToken(user._id);
  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid credentials");
  }
  const token = signToken(user._id);
  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});
