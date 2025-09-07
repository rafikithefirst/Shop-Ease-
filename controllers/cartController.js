import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

// Add item to cart (or create cart if new)
export const createCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ message: "Product and quantity required" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const itemPrice = product.price * quantity;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        products: [{ productId, quantity, price: product.price, totalItemPrice: itemPrice }],
        totalCartPrice: itemPrice,
      });
    } else {
      const existingItem = cart.products.find(
        (p) => p.productId.toString() === productId
      );

      if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.totalItemPrice = existingItem.quantity * existingItem.price;
      } else {
        cart.products.push({
          productId,
          quantity,
          price: product.price,
          totalItemPrice: itemPrice,
        });
      }

      cart.totalCartPrice = cart.products.reduce(
        (sum, item) => sum + item.totalItemPrice,
        0
      );
    }

    await cart.save();
    res.status(201).json({ message: "Item added to cart", cart });
  } catch (error) {
    res.status(500).json({ message: "Failed to add item to cart" });
  }
};

// Get all cart items for logged-in user
export const getCartItems = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate("products.productId");

    if (!cart) return res.status(200).json({ message: "Cart is empty", products: [] });

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch cart items" });
  }
};

// Edit a cart item (update quantity)
export const editCartItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;

    if (!productId || quantity == null) {
      return res.status(400).json({ message: "Product and new quantity required" });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.products.find(
      (p) => p.productId.toString() === productId
    );

    if (!item) return res.status(404).json({ message: "Item not found in cart" });

    item.quantity = quantity;
    item.totalItemPrice = item.quantity * item.price;

    cart.totalCartPrice = cart.products.reduce(
      (sum, item) => sum + item.totalItemPrice,
      0
    );

    await cart.save();
    res.status(200).json({ message: "Cart item updated", cart });
  } catch (error) {
    res.status(500).json({ message: "Failed to update cart item" });
  }
};

// Remove an item from the cart
export const deleteCartItems = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.products = cart.products.filter(
      (p) => p.productId.toString() !== productId
    );

    cart.totalCartPrice = cart.products.reduce(
      (sum, item) => sum + item.totalItemPrice,
      0
    );

    await cart.save();
    res.status(200).json({ message: "Item removed from cart", cart });
  } catch (error) {
    res.status(500).json({ message: "Failed to remove item from cart" });
  }
};
