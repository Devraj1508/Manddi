
import express from "express";

import {
  createProduct,
  getAllProducts,
  getProductById
} from "./product.controller.js";

import { validateProduct } from "./product.validation.js";

// Import authentication middleware
import { protect } from "../../middleware/auth.middleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Protected route
router.post("/", protect, validateProduct, createProduct);

export default router;
