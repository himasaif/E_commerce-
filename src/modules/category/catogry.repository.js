import { prisma } from "../../config/prisma.js";

export const createCategory = (data) => {
  return prisma.category.create({ data });
};
export const findByNameAndParentId = (name, parentId) => {
  return prisma.category.findFirst({
    where: {
      name,
      parentId: parentId ?? null,
    },
  });
};

export const getAll = () => {
  return prisma.category.findMany({
    include: {
      children: true,
    },
  });
};

export const getMainCategories = () => {
  return prisma.category.findMany({
    where: { parentId: null },
    include: { children: true },
  });
};

export const getSubCategories = (parentId) => {
  return prisma.category.findMany({
    where: { parentId },
  });
};

export const findById = (id) => {
  return prisma.category.findUnique({ where: { id } });
};

export const updateCategory = (id, data) => {
  return prisma.category.update({
    where: { id },
    data,
  });
};

export const deleteCategory = (id) => {
  return prisma.category.delete({
    where: { id },
  });
};
