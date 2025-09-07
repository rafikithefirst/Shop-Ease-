import express from "express";
import {
  createProduct,
  getAllProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { authMiddleware, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Admin only
router.post("/create", authMiddleware, isAdmin, createProduct)
      .put("/update/:id", authMiddleware, isAdmin, updateProduct)
      .delete("/delete/:id", authMiddleware, isAdmin, deleteProduct);

// Public (or logged-in users)
router.get("/", getAllProducts) // anyone can browse
      .get("/:id", getProduct); // anyone can view a single product


export default router;
