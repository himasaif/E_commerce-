import * as addressRepo from "./address.repository.js";
import { AppError } from "../../utils/appError.js";

export const createAddress = (userId, data) => {
  return addressRepo.createAddress(userId, data);
};

export const getAllAddresses = (userId) => {
  return addressRepo.getAddresses(userId);
};

export const updateAddress = async (addressId, userId, data) => {
  addressId = Number(addressId); // مهم جداً

  const address = await addressRepo.findById(addressId);

  if (!address || address.userId !== userId) {
    throw new AppError("Not allowed to modify this address", 403);
  }

  return addressRepo.updateAddress(addressId, data);
};

export const deleteAddress = async (addressId, userId) => {
  addressId = Number(addressId); // مهم جداً

  const address = await addressRepo.findById(addressId);

  if (!address || address.userId !== userId) {
    throw new AppError("Not allowed to delete this address", 403);
  }

  return addressRepo.deleteAddress(addressId);
};
