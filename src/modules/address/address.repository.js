import { prisma } from "../../config/prisma.js";

export const createAddress= (userId, data) => {
  return prisma.address.create({
    data: { ...data, userId },
  });
};
export const findById = (id) => {
  return prisma.address.findUnique({ where: { id } });
};

export const getAddresses = (userId) => {
  return prisma.address.findMany({
    where: { userId },
  });
};

export const updateAddress = (id, data) => {
  return prisma.address.update({
    where: { id },
    data,
  });
};

export const deleteAddress = (id) => {
  return prisma.address.delete({
    where: { id },
  });
};
