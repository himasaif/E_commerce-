import * as addressService from "./address.service.js";
import { catchAsync } from "../../utils/error-handling.js";

export const createAddress = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const data = req.body;

  const address = await addressService.createAddress(userId, data);

  res.status(201).json({
    status: "success",
    message: "Address created successfully",
    data: address,
  });
});

export const getAllAddresses = catchAsync(async (req, res, next) => {
  const userId = req.user.id;

  const addresses = await addressService.getAllAddresses(userId);

  res.status(200).json({
    status: "success",
    count: addresses.length,
    data: addresses,
  });
});

export const updateAddress = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const addressId = Number(req.params.id);  // ← هنا
  const data = req.body;

  const updated = await addressService.updateAddress(addressId, userId, data);

  res.status(200).json({
    status: "success",
    message: "Address updated successfully",
    data: updated,
  });
});

export const deleteAddress = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const addressId = Number(req.params.id);  // ← وهنا

  await addressService.deleteAddress(addressId, userId);

  res.status(200).json({
    status: "success",
    message: "Address deleted successfully",
  });
});
