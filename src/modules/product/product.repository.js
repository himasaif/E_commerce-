import { prisma } from "../../config/prisma.js";

// -------------------------------
// CREATE PRODUCT
// -------------------------------
export const createProduct = async (data) => {
  return prisma.product.create({
    data: {
      name: data.name,
      price: data.price,
      stock: data.stock,
      description: data.description,
      categoryId: data.categoryId,

      ...(data.images?.length
        ? {
            images: {
              create: data.images.map((img) => ({
                url: img.url,
                publicId: img.publicId,
              })),
            },
          }
        : {}),

      ...(data.types?.length
        ? {
            types: {
              create: data.types.map((t) => ({
                name: t.name,
                value: t.value ?? t.name,
              })),
            },
          }
        : {}),
    },
    include: { images: true, types: true, category: true },
  });
};

// -------------------------------
// GET PRODUCT BY ID (FULL DETAILS)
// -------------------------------


// -------------------------------
// GET PRODUCT WITH IMAGES ONLY (used in update logic)
// -------------------------------
export const getProductWithImages = async (id) => {
  return prisma.product.findUnique({
    where: { id },
    include: { images: true, types: true },
  });
};

// -------------------------------
// DELETE IMAGES BY IDS
// -------------------------------
export const deleteImagesByIds = async (ids) => {
  return prisma.productImage.deleteMany({
    where: { id: { in: ids } },
  });
};

// -------------------------------
// ADD NEW IMAGES
// -------------------------------
export const createImages = async (productId, images) => {
  return prisma.productImage.createMany({
    data: images.map((img) => ({
      productId,
      url: img.url,
      publicId: img.publicId,
    })),
  });
};

// -------------------------------
// REPLACE TYPES
// -------------------------------
export const replaceTypes = async (productId, types) => {
  await prisma.productType.deleteMany({ where: { productId } });

  if (types.length > 0) {
    await prisma.productType.createMany({
      data: types.map((t) => ({
        productId,
        name: t.name,
        value: t.value,
      })),
    });
  }
};

// -------------------------------
// UPDATE PRODUCT FIELDS ONLY
// -------------------------------
export const updateProductFields = async (id, fields) => {
  return prisma.product.update({
    where: { id },
    data: fields,
    include: { images: true, types: true, category: true },
  });
};

// -------------------------------
// SOFT DELETE
// -------------------------------
export const softDeleteProduct = async (id) => {
  return prisma.product.update({
    where: { id },
    data: { isDeleted: true, deletedAt: new Date() },
  });
};

export const getProductById = async (id) => {
  return prisma.product.findUnique({
    where: { id: Number(id) },
    include: {
      images: true,
      types: true,
      category: true,
    },
  });
};


export const getAllProducts = async (query = {}) => {
  const {
    page = 1,
    limit = 20,
    search,
    categoryId,
  } = query;

  const where = {
    isDeleted: false, // لو عندك soft delete
    ...(categoryId ? { categoryId: Number(categoryId) } : {}),
    ...(search
      ? { name: { contains: String(search), mode: "insensitive" } }
      : {}),
  };

  const skip = (Number(page) - 1) * Number(limit);

  const data = await prisma.product.findMany({
    where,
    include: {
      images: true,
      types: true,
      category: true,
    },
    orderBy: { createdAt: "desc" },
    skip,
    take: Number(limit),
  });

  const total = await prisma.product.count({ where });

  return {
    data,
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / Number(limit)),
    },
  };
};