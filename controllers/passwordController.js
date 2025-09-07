import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/User.js";
import {generateOTP, sendMail} from "../utils/sendEmail.js";

// Request password reset

export const passwordResetRequest = async (req, res) => {
  const { email } = req.body; 

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User not found. Please register first to continue." });
    }

    // generate secure reset token
    const { token, otpExpires } = generateOTP();

    user.passwordResetToken = token;
    user.passwordResetExpires = otpExpires;
    await user.save();

 // send reset link via email
await sendMail({
  mailFrom: `ShopEase <${process.env.EMAIL_USER}>`,
  mailTo: email,
  subject: "Reset Your ShopEase Password",
  body: `
    <p>Hello ${user.name},</p>
    <p>We received a request to reset your ShopEase account password.</p>
    <p>Click the link below to reset your password:</p>
    <p><a href="http://localhost:2000/api/auth/reset/${token}">Reset Password</a></p>
    <p>This link will expire in 5 minutes for your security.</p>
    <br/>
    <small>If you didn’t request this, you can safely ignore this email.</small>
  `,
});

    res.status(200).json({
      message: "Password reset request sent successfully. Check your email.",
    });
  } catch (error) {
    console.error("Error in passwordResetRequest:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Reset password

export const passwordReset = async (req, res) => {
  const { token, newPassword } = req.body;

  try {
    const user = await User.findOne({
      passwordResetToken: token,
      passwordResetExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res
        .status(400)
        .json({ message: "Password reset token is invalid or expired" });
    }

    // hash new password
    user.password = await bcrypt.hash(newPassword, 10);
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;

    await user.save();

    res.status(200).json({
      message: "Password reset successfully. Proceed to login with your new password.",
    });
  } catch (error) {
    console.error("Error in passwordReset:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
