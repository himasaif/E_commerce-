// src/modules/cart/cart.service.js
import * as cartRepo from "./cart.repository.js";
import { AppError } from "../../utils/appError.js";

//
// GET OR CREATE CART
//
export const getOrCreateCart = async (sessionToken, userId) => {
  return cartRepo.ensureCartExists(sessionToken, userId);
};

//
// ADD ITEM TO CART
//
export const addToCart = async (
  sessionToken,
  userId,
  productId,
  quantity = 1
) => {
  if (quantity <= 0) {
    throw new AppError("Quantity must be > 0", 400);
  }

  // 1️⃣ Validate product existence + stock
  const product = await cartRepo.getProduct(productId);
  if (!product) throw new AppError("Product not found", 404);
  if (product.stock < quantity)
    throw new AppError(`Only ${product.stock} items left`, 400);

  // 2️⃣ Get or create cart
  const cart = await cartRepo.ensureCartExists(sessionToken, userId);

  // 3️⃣ Add or update item
  await cartRepo.addItem(cart.id, productId, quantity);

  // 4️⃣ Get updated cart + totals
  const updatedCart = await cartRepo.getActiveCart(sessionToken, userId);
  const totals = cartRepo.calculateCartTotals(updatedCart);

  return { cart: updatedCart, totals };
};

//
// UPDATE QUANTITY
//
export const updateQuantity = async (cartItemId, quantity) => {
  if (quantity <= 0) throw new AppError("Quantity must be > 0", 400);

  // 1️⃣ Get item + product
  const item = await cartRepo.getCartItem(cartItemId);
  if (!item) throw new AppError("Cart item not found", 404);

  if (item.product.stock < quantity)
    throw new AppError(`Only ${item.product.stock} in stock`, 400);

  // 2️⃣ Update quantity
  await cartRepo.updateQuantity(cartItemId, quantity);

  return { message: "Quantity updated" };
};

//
// REMOVE ITEM
//
export const removeItem = async (cartItemId) => {
  const item = await cartRepo.getCartItem(cartItemId);
  if (!item) throw new AppError("Cart item not found", 404);

  await cartRepo.removeItem(cartItemId);
  return { message: "Item removed" };
};

//
// CLEAR CART (by current session/user)
//
export const clearCart = async (sessionToken, userId) => {
  const cart = await cartRepo.getActiveCart(sessionToken, userId);
  if (!cart) {
    return { message: "Cart is already empty" };
  }

  await cartRepo.clearCart(cart.id);
  return { message: "Cart cleared" };
};

//
// MERGE GUEST CART → USER CART
//
export const mergeCarts = async (guestToken, userId) => {
  await cartRepo.mergeCarts(guestToken, userId); // repository handles prisma
  return { message: "Carts merged successfully" };
};

//
// GET CART + TOTALS
//
export const getCart = async (sessionToken, userId) => {
  const cart = await cartRepo.ensureCartExists(sessionToken, userId);
  const totals = cart.items?.length
    ? cartRepo.calculateCartTotals(cart)
    : { subtotal: 0, totalQty: 0, itemCount: 0 };

  return { cart, totals };
};
