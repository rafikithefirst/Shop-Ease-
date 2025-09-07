import { Router } from "express";

const allApis = Router();

// List of all E-Commerce APIs
const apis = [
  {
    name: "auth",
    description: "Authentication APIs",
    endpoints: [
      "POST http://localhost:2000/api/auth/register   // register new user",
      "POST http://localhost:2000/api/auth/login      // login user",
      "POST http://localhost:2000/api/auth/logout     // logout user",
    ],
  },
  {
    name: "users",
    description: "User management APIs",
    endpoints: [
      "GET http://localhost:2000/api/users/profile        // get my profile",
      "PUT http://localhost:2000/api/users/profile        // update my profile",
      "GET http://localhost:2000/api/users/               // (admin) get all users",
      "GET http://localhost:2000/api/users/:id            // (admin) get single user",
      "DELETE http://localhost:2000/api/users/delete/:id  // (admin) delete user",
    ],
  },
  {
    name: "products",
    description: "Product APIs",
    endpoints: [
      "POST http://localhost:2000/api/products/create     // (admin) create product",
      "GET http://localhost:2000/api/products             // get all products",
      "GET http://localhost:2000/api/products/:id         // get single product",
      "PUT http://localhost:2000/api/products/update/:id  // (admin) update product",
      "DELETE http://localhost:2000/api/products/delete/:id // (admin) delete product",
    ],
  },
  {
    name: "cart",
    description: "Shopping cart APIs",
    endpoints: [
      "POST http://localhost:2000/api/cart/create         // add to cart",
      "GET http://localhost:2000/api/cart                 // get my cart items",
      "PUT http://localhost:2000/api/cart/edit            // edit cart item (increase/decrease)",
      "DELETE http://localhost:2000/api/cart/delete       // delete/clear cart",
    ],
  },
      {
    name: "password",
    description: "Password reset APIs",
    endpoints: [
      "POST http://localhost:2000/api/password/request   // request reset link/OTP",
      "POST http://localhost:2000/api/password/reset/:token   // reset password with token"
    ],
  },
  {
    name: "otp",
    description: "OTP related APIs (optional, if enabled)",
    endpoints: [
      "POST http://localhost:2000/api/otp/verify",
      "POST http://localhost:2000/api/otp/resend"
    ],
  },
];

allApis.get("/", (req, res) => {
  res.status(200).json({ apis });
});

export default allApis;
