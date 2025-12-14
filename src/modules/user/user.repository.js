import { prisma } from "../../config/prisma.js";


export const findUserById = (id) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export const changePassword = (id, hashedPassword) => {
  return prisma.user.update({
    where: { id },
    data: { password: hashedPassword },
  });
};


export const deleteUserFull = (userId) => {
  return prisma.$transaction([
    prisma.tokenBlacklist.deleteMany({ where: { userId } }),


    prisma.profile.deleteMany({ where: { userId } }),


    prisma.address.deleteMany({ where: { userId } }),


    prisma.cartItem.deleteMany({ where: { cart: { userId } } }),


    prisma.cart.deleteMany({ where: { userId } }),


    prisma.orderItem.deleteMany({
      where: { order: { userId } },
    }),
    prisma.order.deleteMany({ where: { userId } }),


    prisma.user.delete({ where: { id: userId } }),
  ]);
};


export const deleteUserTokens = (userId) => {
  return prisma.tokenBlacklist.deleteMany({ where: { userId } });
};
