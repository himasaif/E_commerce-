// src/modules/cart/cart.repository.js
import { prisma } from "../../config/prisma.js";

//
// 0) GET PRODUCT (for validation)
//
export const getProduct = async (productId) => {
  return prisma.product.findFirst({
    where: { id: productId, isDeleted: false },
  });
};

//
// 1) GET ACTIVE CART
// - لو userId موجود: هات سلة اليوزر
// - غير كده: هات سلة الجيست بالـ sessionToken (وبشرط userId=null)
//
export const getActiveCart = async (sessionToken, userId) => {
  // User cart first
  if (userId) {
    const userCart = await prisma.cart.findFirst({
      where: { isActive: true, userId },
      include: { items: { include: { product: true } } },
    });
    if (userCart) return userCart;
  }

  // Guest cart
  if (sessionToken) {
    return prisma.cart.findFirst({
      where: { isActive: true, sessionToken, userId: null },
      include: { items: { include: { product: true } } },
    });
  }

  return null;
};

//
// 2) CREATE CART
//
export const createCart = async (sessionToken, userId = null) => {
  return prisma.cart.create({
    data: { sessionToken, userId, isActive: true },
    include: { items: { include: { product: true } } },
  });
};

//
// 3) ENSURE CART EXISTS (Guest أو User)
//
export const ensureCartExists = async (sessionToken, userId) => {
  let cart = await getActiveCart(sessionToken, userId);
  if (!cart) cart = await createCart(sessionToken, userId ?? null);
  return cart;
};

//
// 4) ATTACH GUEST CART TO USER (وقت تأكيد الأوردر فقط)
//
export const attachCartToUser = async (cartId, userId) => {
  return prisma.cart.update({
    where: { id: cartId },
    data: { userId },
  });
};

//
// 5) ADD OR UPDATE ITEM
//
export const addItem = async (cartId, productId, quantity) => {
  return prisma.cartItem.upsert({
    where: { cartId_productId: { cartId, productId } },
    update: { quantity: { increment: quantity } },
    create: { cartId, productId, quantity },
  });
};

//
// 6) UPDATE ITEM QUANTITY (لو service محتاجها)
//
export const updateQuantity = async (cartItemId, quantity) => {
  return prisma.cartItem.update({
    where: { id: cartItemId },
    data: { quantity },
  });
};

//
// 7) REMOVE CART ITEM (لو service محتاجها)
//
export const removeItem = async (cartItemId) => {
  return prisma.cartItem.delete({
    where: { id: cartItemId },
  });
};

//
// 8) CLEAR CART (لو عندك endpoint clear)
//
export const clearCart = async (cartId) => {
  return prisma.cartItem.deleteMany({
    where: { cartId },
  });
};

//
// 9) CALCULATE TOTALS
//
export const calculateCartTotals = (cart) => {
  let subtotal = 0;
  let totalQty = 0;

  for (const item of cart.items) {
    subtotal += item.quantity * item.product.price;
    totalQty += item.quantity;
  }

  return { subtotal, totalQty, itemCount: cart.items.length };
};
