// src/modules/cart/cart.controller.js
import * as cartService from "./cart.service.js";
import { catchAsync } from "../../utils/error-handling.js";

// ملاحظة: أنا بافترض إن ensureCartSession بيحط الـ sessionToken في req.sessionToken
// لو اسمها مختلف، بس عدّل السطر اللي بياخد الـ sessionToken.

const getSessionToken = (req) => req.sessionToken || req.cookies?.cartToken;

// ADD ITEM TO CART
export const addToCart = catchAsync(async (req, res) => {
  const sessionToken = getSessionToken(req);
  const userId = req.user?.id || null;

  const { productId, quantity } = req.body;

  const result = await cartService.addToCart(
    sessionToken,
    userId,
    Number(productId),
    quantity ?? 1
  );

  res.status(200).json({
    status: "success",
    message: "Item added to cart",
    data: result,
  });
});

// GET CART
export const getCart = catchAsync(async (req, res) => {
  const sessionToken = getSessionToken(req);
  const userId = req.user?.id || null;

  const result = await cartService.getCart(sessionToken, userId);

  res.status(200).json({
    status: "success",
    data: result,
  });
});

// UPDATE ITEM QUANTITY
export const updateQuantity = catchAsync(async (req, res) => {
  const { cartItemId, quantity } = req.body;

  const result = await cartService.updateQuantity(
    Number(cartItemId),
    Number(quantity)
  );

  res.status(200).json({
    status: "success",
    message: "Quantity updated",
    data: result,
  });
});

// REMOVE ITEM
export const removeItem = catchAsync(async (req, res) => {
  const cartItemId = Number(req.params.cartItemId);

  const result = await cartService.removeItem(cartItemId);

  res.status(200).json({
    status: "success",
    message: "Item removed",
    data: result,
  });
});

// CLEAR CART (current session/user)
export const clearCart = catchAsync(async (req, res) => {
  const sessionToken = getSessionToken(req);
  const userId = req.user?.id || null;

  const result = await cartService.clearCart(sessionToken, userId);

  res.status(200).json({
    status: "success",
    message: result.message,
  });
});

// MERGE GUEST CART → USER CART (after login)
export const mergeCarts = catchAsync(async (req, res) => {
  const guestToken = getSessionToken(req);
  const userId = req.user.id;

  const result = await cartService.mergeCarts(guestToken, userId);

  res.status(200).json({
    status: "success",
    message: result.message,
  });
});
