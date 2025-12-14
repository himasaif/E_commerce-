import { catchAsync } from "../../utils/error-handling.js";
import * as productService from "./product.service.js";

// --------------------------------------------
// CREATE PRODUCT
// --------------------------------------------
export const createProduct = catchAsync(async (req, res, next) => {
  const product = await productService.createProduct(req.body, req.files);
    

  res.status(201).json({
    status: "success",
    message: "Product created successfully",
    data: product,
  });
});

// --------------------------------------------
// GET ALL PRODUCTS
// --------------------------------------------
export const getAllProducts = catchAsync(async (req, res, next) => {
  const result = await productService.getAllProducts(req.query);

  res.status(200).json({
    status: "success",
    ...result,
  });
});

// --------------------------------------------
// GET PRODUCT BY ID
// --------------------------------------------
export const getProduct = catchAsync(async (req, res, next) => {
  const product = await productService.getProduct(req.params.id);

  res.status(200).json({
    status: "success",
    data: product,
  });
});

// --------------------------------------------
// UPDATE PRODUCT (FINAL VERSION)
// --------------------------------------------

export const updateProduct = catchAsync(async (req, res, next) => {
   console.log("FILES RECEIVED:", req.files);
   console.log("BODY RECEIVED:", req.body);
  const updated = await productService.updateProduct(
    req.params.id,
    req.body,
    req.files   // << مهم جداً
      
  );


  res.status(200).json({
    status: "success",
    message: "Product updated successfully",
    data: updated,
  });
});

// --------------------------------------------
// SOFT DELETE
// --------------------------------------------
export const softDeleteProduct = catchAsync(async (req, res, next) => {
  await productService.softDeleteProduct(req.params.id);

  res.status(200).json({
    status: "success",
    message: "Product soft deleted successfully",
  });
});
