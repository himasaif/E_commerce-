// src/modules/cart/cart.routes.js
import { Router } from "express";
import * as cartController from "./cart.controller.js";
import { ensureCartSession } from "../../utils/cookies.utils.js";
import { authMiddleware } from "../../middleware/auth.middleware.js";

const cartRouter = Router();

// Always ensure session token exists
cartRouter.use(ensureCartSession);

// --------------------------------------------------
// CART ROUTES
// --------------------------------------------------

// Add product to cart
cartRouter.post("/add-item", cartController.addToCart);

// Get cart (guest or user)
cartRouter.get("/get-cart", cartController.getCart);

// Update item quantity
cartRouter.patch("/update-item", cartController.updateQuantity);

// Remove item
cartRouter.delete("/remove-item/:cartItemId", cartController.removeItem);

// Clear cart (current cart)
cartRouter.delete("/clear-cart", cartController.clearCart);

// Merge guest cart → user cart (called after login)
cartRouter.post("/merge-carts", authMiddleware, cartController.mergeCarts);

export default cartRouter;
