// src/modules/product/product.routes.js

import { Router } from "express";
import * as productController from "./product.controller.js";
import { upload } from "../../middleware/upload.middleware.js";
import { validateBody, validateQuery, validateParams } from "../../middleware/validation.middleware.js";
import * as productValidation from "../../validation/product.validation.js";

const productRouter = Router();

/* ===============================
        CREATE PRODUCT
================================*/
productRouter.post(
  "/create",
  upload.array("images", 5),
  validateBody(productValidation.createProduct),
  productController.createProduct
);

/* ===============================
       GET ALL PRODUCTS
================================*/
productRouter.get(
  "/all-products",
  validateQuery(productValidation.queryProducts),
  productController.getAllProducts
);

/* ===============================
        GET SINGLE PRODUCT
================================*/
productRouter.get(
  "/get-product/:id",
  validateParams(productValidation.productId),
  productController.getProduct
);

/* ===============================
          UPDATE PRODUCT
================================*/
productRouter.put(
  "/update-product/:id",
  validateParams(productValidation.productId),
  validateBody(productValidation.updateProduct),
  productController.updateProduct
);

/* ===============================
          SOFT DELETE
================================*/
productRouter.delete(
  "/delete-product/:id",
  validateParams(productValidation.productId),
  productController.softDeleteProduct
);

export default productRouter;
