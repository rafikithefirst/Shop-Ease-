import express from "express";
import { passwordResetRequest, passwordReset } from "../controllers/passwordController.js";

const router = express.Router();

// Request reset link/OTP
router.post("/request", passwordResetRequest);

// Reset password
router.post("/reset", passwordReset);

export default router;
