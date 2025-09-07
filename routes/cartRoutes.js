import express from "express";
import {
  createCart,
  getCartItems,
  editCartItem,
  deleteCartItems,
} from "../controllers/cartController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/create", authMiddleware, createCart)          // Add to cart
      .get("/", authMiddleware, getCartItems)         // Get cart items
      .put("/edit", authMiddleware, editCartItem)       // Edit cart item
      .delete("/delete", authMiddleware, deleteCartItems);   // Delete cart item

export default router;
