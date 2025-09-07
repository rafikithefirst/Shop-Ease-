import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import otpRoutes from "./routes/otpRoutes.js";
import passwordRoutes from "./routes/passwordRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import allApis from "./routes/allApiRoutes.js";
import { startClearAbandonedCarts } from "./cronJobs/clearAbandonedCarts.js";
import cors from "cors";
import connectDb from "./db/mongodb.js";


dotenv.config();
connectDb();
startClearAbandonedCarts();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


//  Routes
app.use("/api/auth", authRoutes);
app.use("/api/otp", otpRoutes);          
app.use("/api/password", passwordRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/", allApis);

const port = process.env.PORT || 2000;

app.listen(port, () => {
  console.log(`✅ ShopEase server is running on port ${port}`);
});
