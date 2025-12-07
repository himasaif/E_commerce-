// src/modules/product/product.service.js
import * as productRepo from "./product.repository.js";
import { uploadToCloudinary } from "../../utils/uploadToCloudinary.utils.js";
import { AppError } from "../../utils/appError.js";

// ==================================================
// Create Product
// ==================================================
export const createProduct = async (data, files) => {
  let types = [];

  if (data.types) {
    try {
      types = JSON.parse(data.types);
      if (!Array.isArray(types)) throw new Error();
    } catch {
      throw new AppError("Invalid format for 'types'. Must be an array.", 400);
    }
  }

  let imageURLs = [];
  if (files?.length > 0) {
    for (const file of files) {
      const url = await uploadToCloudinary(file.buffer, "products");
      imageURLs.push(url);
    }
  }

  return productRepo.createProduct({
    name: data.name,
    price: Number(data.price),
    stock: Number(data.stock),
    description: data.description,
    categoryId: Number(data.categoryId),
    images: imageURLs,
    types,
  });
};

// ==================================================
// Get Products (search, filters, pagination…)
// ==================================================
export const getAllProducts = async (query) => {
  return await productRepo.getAllProducts(query);
};

// ==================================================
// Get Single Product
// ==================================================
export const getProduct = async (id) => {
  const product = await productRepo.getProductById(id);

  if (!product) throw new AppError("Product not found", 404);

  return product;
};

// ==================================================
// Update Product
// ==================================================
export const updateProduct = async (id, data) => {
  const exists = await productRepo.getProductById(id);

  if (!exists) throw new AppError("Product not found", 404);

  return productRepo.updateProduct(id, data);
};

// ==================================================
// Soft Delete Product
// ==================================================
export const softDeleteProduct = async (id) => {
  const exists = await productRepo.getProductById(id);

  if (!exists) throw new AppError("Product not found", 404);

  return productRepo.softDeleteProduct(id);
};
