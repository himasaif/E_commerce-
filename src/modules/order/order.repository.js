import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/appError.js";

export const createOrderFromCartTx = async ({
  userId,
  addressId,
  subtotal,
  totalPrice,
  cart,
}) => {
  const order = await prisma.$transaction(async (tx) => {
    // 1) Create Order
    const createdOrder = await tx.order.create({
      data: {
        userId,
        addressId,
        subtotal,
        totalPrice,
        paymentMethod: "COD", // ✅ ثابت داخلي لأن DB عندك طالبه
        status: "pending",
      },
    });

    // 2) Stock validation + decrement (Atomic)
    for (const item of cart.items) {
      const qty = Number(item.quantity) || 0;
      if (qty <= 0) {
        throw new AppError("Invalid item quantity in cart", 400);
      }

      const stockUpdate = await tx.product.updateMany({
        where: {
          id: item.productId,
          isDeleted: false,
          stock: { gte: qty },
        },
        data: {
          stock: { decrement: qty },
        },
      });

      if (stockUpdate.count === 0) {
        const p = await tx.product.findUnique({
          where: { id: item.productId },
          select: { id: true, name: true, stock: true, isDeleted: true },
        });

        if (!p || p.isDeleted) {
          throw new AppError("Product not available", 404);
        }

        throw new AppError(
          `Not enough stock for "${p.name}". Available: ${p.stock}`,
          400
        );
      }
    }

    // 3) Create Order Items (snapshot price)
    const orderItemsData = cart.items.map((item) => ({
      orderId: createdOrder.id,
      productId: item.productId,
      quantity: item.quantity,
      price: item.product.price,
    }));

    await tx.orderItem.createMany({ data: orderItemsData });

    // 4) Clear cart + disable it
    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
    await tx.cart.update({
      where: { id: cart.id },
      data: { isActive: false },
    });

    return createdOrder;
  });

  // 5) Return full order
  return prisma.order.findFirst({
    where: { id: order.id, userId },
    include: {
      items: { include: { product: true } },
      address: true,
    },
  });
};

export const findUserOrders = (userId) => {
  return prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      items: { include: { product: true } },
      address: true,
    },
  });
};

export const findOrderByIdForUser = (orderId, userId) => {
  return prisma.order.findFirst({
    where: { id: orderId, userId },
    include: {
      items: { include: { product: true } },
      address: true,
    },
  });
};

export const updateOrderStatusForUser = async (orderId, userId, status) => {
  await prisma.order.updateMany({
    where: { id: orderId, userId },
    data: { status },
  });

  return prisma.order.findFirst({
    where: { id: orderId, userId },
    include: {
      items: { include: { product: true } },
      address: true,
    },
  });
};

// ✅ Cancel order + رجّع stock (Atomic)
export const cancelOrderTx = async (orderId, userId) => {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findFirst({
      where: { id: orderId, userId },
      include: { items: true },
    });

    if (!order) return null;

    if (order.status !== "pending") {
      throw new AppError("Only pending orders can be cancelled", 400);
    }

    // رجّع stock
    for (const item of order.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { increment: item.quantity } },
      });
    }

    // حدّث الحالة
    await tx.order.update({
      where: { id: orderId },
      data: { status: "cancelled" },
    });

    // رجّع order كامل
    return tx.order.findFirst({
      where: { id: orderId, userId },
      include: {
        items: { include: { product: true } },
        address: true,
      },
    });
  });
};
