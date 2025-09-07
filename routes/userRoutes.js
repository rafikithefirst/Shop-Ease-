import express from "express";
import {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  getUserById,
  deleteUser,
} from "../controllers/userController.js";
import { authMiddleware, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Logged-in user routes

router.get("/profile", authMiddleware, getMyProfile)         // GET own profile
      .put("/profile", authMiddleware, updateMyProfile);       // Update own profile


// Admin-only routes

router.get("/", authMiddleware, isAdmin, getAllUsers)   // Get all users
      .get("/:id", authMiddleware, isAdmin, getUserById) // Get single user
      .delete("/delete/:id", authMiddleware, isAdmin, deleteUser); // Delete user

export default router;
