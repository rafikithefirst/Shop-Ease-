import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  color: String,
  price: { type: Number, required: true },
  size: String,
  stock: { type: Number, default: 1 }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
