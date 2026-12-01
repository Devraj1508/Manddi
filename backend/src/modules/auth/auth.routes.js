
import express from "express";

import {
  register,
  login,
  getMe,
  logout
} from "./auth.controller.js";

import {
  validateRegister,
  validateLogin
} from "./auth.validation.js";

import { protect } from "../../middleware/auth.middleware.js";

const router = express.Router();

// Registration
router.post("/register", validateRegister, register);

// Login
router.post("/login", validateLogin, login);

// Get logged-in user
router.get("/me", protect, getMe);

// Logout
router.post("/logout", protect, logout);

export default router;
