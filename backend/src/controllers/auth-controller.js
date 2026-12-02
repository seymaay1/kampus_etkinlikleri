import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { User } from "../models/user-model.js";

function fail(res, status, message) {
  return res.status(status).json({ error: { message } });
}

// POST /auth/register
export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};
    if (!name || !email || !password) {
      return fail(res, 400, "name, email and password are required");
    }
    if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
      return fail(res, 400, "name, email and password must be strings");
    }
    if (password.length < 6) {
      return fail(res, 400, "Password must be at least 6 characters");
    }
    const mevcut = await User.findOne({ email: email.trim().toLowerCase() });
    if (mevcut) return fail(res, 409, "Email already registered");

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) return fail(res, 409, "Email already registered");
    if (err.name === "ValidationError") return fail(res, 400, err.message);
    next(err);
  }
}

// POST /auth/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string") {
      return fail(res, 401, "Invalid email or password");
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) return fail(res, 401, "Invalid email or password");

    const dogru = await bcrypt.compare(password, user.passwordHash);
    if (!dogru) return fail(res, 401, "Invalid email or password");

    const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

// GET /auth/me
export async function me(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.user.id)) {
      return fail(res, 401, "Unauthorized");
    }
    const user = await User.findById(req.user.id);
    if (!user) return fail(res, 401, "Unauthorized");
    res.json(user);
  } catch (err) {
    next(err);
  }
}