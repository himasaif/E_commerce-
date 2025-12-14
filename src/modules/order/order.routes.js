// src/modules/order/order.routes.js
import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { ensureCartSession } from "../../utils/cookies.utils.js";
import * as orderController from "./order.controller.js";

const orderRouter = Router();

// لازم يكون فيه sessionToken
orderRouter.use(ensureCartSession);

// ✅ Checkout preview (Guest أو User)
orderRouter.get(
  "/checkout",
  orderController.checkoutPreview
);

// ✅ Create order (لازم Login)
orderRouter.post(
  "/create",
  authMiddleware,
  orderController.createOrder
);

// ✅ My orders
orderRouter.get(
  "/get-all-orders",
  authMiddleware,
  orderController.getMyOrders
);

// ✅ Single order
orderRouter.get(
  "/get-order/:orderId",
  authMiddleware,
  orderController.getOrderById
);

// ✅ Cancel order
orderRouter.patch(
  "/:orderId/cancel",
  authMiddleware,
  orderController.cancelOrder
);

export default orderRouter;
