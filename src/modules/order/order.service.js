import { AppError } from "../../utils/appError.js";
import * as cartRepo from "../cart/cart.repository.js";
import * as orderRepo from "./order.repository.js";

const MIN_ORDER_AMOUNT = Number(process.env.MIN_ORDER_AMOUNT) || 0;

export const createOrderFromCart = async (userId, { addressId, sessionToken }) => {
  // 1) Get active cart (user or guest)
  const cart = await cartRepo.getActiveCart(sessionToken, userId);

  if (!cart || !cart.items || cart.items.length === 0) {
    throw new AppError("Your cart is empty", 400);
  }

  // 2) If cart is guest and user is logged in => attach cart to user
  if (cart.userId === null && userId) {
    await cartRepo.attachCartToUser(cart.id, userId);
    cart.userId = userId;
  }

  // 3) Calculate totals
  const subtotal = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const totalPrice = subtotal;

  if (totalPrice <= 0) {
    throw new AppError("Order total must be greater than 0", 400);
  }

  if (MIN_ORDER_AMOUNT && totalPrice < MIN_ORDER_AMOUNT) {
    throw new AppError(`Minimum order amount is ${MIN_ORDER_AMOUNT}`, 400);
  }

  // 4) Create order (payment method ثابت داخل repo)
  const order = await orderRepo.createOrderFromCartTx({
    userId,
    addressId,
    subtotal,
    totalPrice,
    cart,
  });

  return order;
};

export const getMyOrders = async (userId) => {
  return orderRepo.findUserOrders(userId);
};

export const getOrderById = async (userId, orderId) => {
  const order = await orderRepo.findOrderByIdForUser(orderId, userId);
  if (!order) {
    throw new AppError("Order not found", 404);
  }
  return order;
};

// ✅ Cancel + رجّع stock
export const cancelOrder = async (userId, orderId) => {
  const cancelled = await orderRepo.cancelOrderTx(orderId, userId);
  if (!cancelled) {
    throw new AppError("Order not found", 404);
  }
  return cancelled;
};
