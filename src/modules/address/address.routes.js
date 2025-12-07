import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { validationMiddleware } from "../../middleware/validation.middleware.js";

import * as addressValidation from "../../validation/address.validation.js";
import * as addressController from "./address.controller.js";

const addressRouter = Router();

// ===============================
// CREATE ADDRESS
// ===============================
addressRouter.post(
  "/add-address",
  authMiddleware,
  validationMiddleware(addressValidation.addressSchema),
  addressController.createAddress
);

// ===============================
// GET ALL ADDRESSES FOR USER
// ===============================
addressRouter.get(
  "/all-addresses",
  authMiddleware,
  addressController.getAllAddresses
);

// ===============================
// UPDATE ADDRESS
// ===============================
addressRouter.put(
  "/update-address/:id",
  authMiddleware,
  validationMiddleware(addressValidation.addressSchema),
  addressController.updateAddress
);

// ===============================
// DELETE ADDRESS
// ===============================
addressRouter.delete(
  "/delete-address/:id",
  authMiddleware,
  addressController.deleteAddress
);

export default addressRouter;
