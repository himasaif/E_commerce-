// src/modules/product/product.repository.js
import { prisma } from "../../config/prisma.js";

// ===============================
// Create Product
// ===============================
export const createProduct = async (data) => {
  return prisma.product.create({
    data: {
      name: data.name,
      price: data.price,
      stock: data.stock,
      description: data.description,
      categoryId: data.categoryId,

      images: {
        create: data.images.map((url) => ({ url })),
      },

      types: {
        create: data.types.map((t) => ({
          name: t.name,
          value: t.value,
        })),
      },
    },
    include: {
      images: true,
      types: true,
      category: true,
    },
  });
};

// ===============================
// Get Products (Search + Filters + Sort + Pagination)
// ===============================
export const getAllProducts = async (query) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const filters = {
    isDeleted: false,
  };

  if (query.search) {
    filters.name = { contains: query.search, mode: "insensitive" };
  }

  if (query.minPrice || query.maxPrice) {
    filters.price = {};
    if (query.minPrice) filters.price.gte = Number(query.minPrice);
    if (query.maxPrice) filters.price.lte = Number(query.maxPrice);
  }

  let orderBy = {};
  if (query.sort === "price_asc") orderBy = { price: "asc" };
  if (query.sort === "price_desc") orderBy = { price: "desc" };
  if (query.sort === "newest") orderBy = { createdAt: "desc" };
  if (query.sort === "oldest") orderBy = { createdAt: "asc" };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where: filters,
      skip,
      take: limit,
      orderBy,
      include: {
        images: true,
        types: true,
        category: true,
      },
    }),

    prisma.product.count({ where: filters }),
  ]);

  return {
    products,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};
// ===============================
// Get one product
// ===============================
export const getProductById = async (id) => {
  return prisma.product.findFirst({
    where: { id: Number(id), isDeleted: false },
    include: {
      images: true,
      types: true,
      category: true,
    },
  });
};

// ===============================
// Update product
// ===============================
export const updateProduct = async (id, data) => {
  return prisma.product.update({
    where: { id: Number(id) },
    data,
    include: {
      images: true,
      types: true,
      category: true,
    },
  });
};

// ===============================
// Soft delete (mark deleted)
// ===============================
export const softDeleteProduct = async (id) => {
  return prisma.product.update({
    where: { id: Number(id) },
    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
};
