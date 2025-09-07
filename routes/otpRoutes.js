import express from "express";
import { verifyOtp, resendOtp } from "../controllers/otpController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Verify OTP
router.post("/verify", authMiddleware, verifyOtp);

// Resend OTP
router.post("/resend", authMiddleware, resendOtp);

export default router;
