import { catchAsync } from "../../utils/error-handling.js";
import * as orderService from "./order.service.js";
import {
  validateCreateOrder,
  validateGetOrder,
  validateCancelOrder,
} from "../../validation/order.validation.js";

const getSessionToken = (req) => req.sessionToken || req.cookies?.cartToken;

// ✅ NEW: Checkout preview (Guest أو User)
export const checkoutPreview = catchAsync(async (req, res) => {
  const sessionToken = getSessionToken(req);

  // هنا endpoint مش محمي، فممكن req.user يكون undefined
  const userId = req.user?.id || null;

  const result = await orderService.checkoutPreview(userId, sessionToken);

  res.status(200).json({
    status: "success",
    data: result,
  });
});

export const createOrder = catchAsync(async (req, res) => {
  const userId = req.user.id;
  const sessionToken = getSessionToken(req);

  const data = validateCreateOrder(req.body);

  const order = await orderService.createOrderFromCart(userId, {
    ...data,
    sessionToken,
  });

  res.status(201).json({
    status: "success",
    message: "Order created successfully",
    data: { order },
  });
});

export const getMyOrders = catchAsync(async (req, res) => {
  const userId = req.user.id;

  const orders = await orderService.getMyOrders(userId);

  res.status(200).json({
    status: "success",
    data: { orders },
  });
});

export const getOrderById = catchAsync(async (req, res) => {
  const userId = req.user.id;
  const { orderId } = validateGetOrder(req.params);

  const order = await orderService.getOrderById(userId, orderId);

  res.status(200).json({
    status: "success",
    data: { order },
  });
});

export const cancelOrder = catchAsync(async (req, res) => {
  const userId = req.user.id;
  const { orderId } = validateCancelOrder(req.params);

  const order = await orderService.cancelOrder(userId, orderId);

  res.status(200).json({
    status: "success",
    message: "Order cancelled successfully",
    data: { order },
  });
});
