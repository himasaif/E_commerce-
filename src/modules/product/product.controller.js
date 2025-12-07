// src/modules/product/product.controller.js

import { catchAsync } from "../../utils/error-handling.js";
import * as productService from "./product.service.js";
import { upload } from "../../middleware/upload.middleware.js";


// ==================================================
// Create Product
// ==================================================
export const createProduct = catchAsync(async (req, res, next) => {
  const product = await productService.createProduct(req.body, req.files);

  res.status(201).json({
    status: "success",
    message: "Product created successfully",
    data: product,
  });
});

// ==================================================
// Get Products (search + filters + pagination + sort…)
// ==================================================
export const getAllProducts = catchAsync(async (req, res, next) => {
  const result = await productService.getAllProducts(req.query);

  res.status(200).json({
    status: "success",
    ...result
  });
});

// ==================================================
// Get Single Product
// ==================================================
export const getProduct = catchAsync(async (req, res, next) => {
  const product = await productService.getProduct(req.params.id);

  res.status(200).json({
    status: "success",
    data: product,
  });
});

// ==================================================
// Update Product
// ==================================================
export const updateProduct = catchAsync(async (req, res, next) => {
  const updated = await productService.updateProduct(req.params.id, req.body);

  res.status(200).json({
    status: "success",
    message: "Product updated successfully",
    data: updated,
  });
});

// ==================================================
// Soft Delete
// ==================================================
export const softDeleteProduct = catchAsync(async (req, res, next) => {
  await productService.softDeleteProduct(req.params.id);

  res.status(200).json({
    status: "success",
    message: "Product soft deleted successfully",
  });
});
