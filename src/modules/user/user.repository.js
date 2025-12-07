import { prisma } from "../../config/prisma.js";

// FIND USER BY ID
export const findUserById = (id) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

// CHANGE PASSWORD
export const changePassword = (id, hashedPassword) => {
  return prisma.user.update({
    where: { id },
    data: { password: hashedPassword },
  });
};

// DELETE USER (FULL CLEAN-UP)
export const deleteUserFull = (userId) => {
  return prisma.$transaction([
    prisma.tokenBlacklist.deleteMany({ where: { userId } }),

    // delete profile record
    prisma.profile.deleteMany({ where: { userId } }),

    // delete all addresses
    prisma.address.deleteMany({ where: { userId } }),

    // delete cart items (through cart relation)
    prisma.cartItem.deleteMany({ where: { cart: { userId } } }),

    // delete carts
    prisma.cart.deleteMany({ where: { userId } }),

    // delete orders + orderItems
    prisma.orderItem.deleteMany({
      where: { order: { userId } },
    }),
    prisma.order.deleteMany({ where: { userId } }),

    // delete user
    prisma.user.delete({ where: { id: userId } }),
  ]);
};

// DELETE ONLY TOKENS
export const deleteUserTokens = (userId) => {
  return prisma.tokenBlacklist.deleteMany({ where: { userId } });
};
