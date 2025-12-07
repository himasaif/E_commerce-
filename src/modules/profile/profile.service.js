import * as profileRepo from "./profile.repository.js";
import { AppError } from "../../utils/appError.js";
import { Encryption, decryption } from "../../utils/encryption.utils.js";

export const getProfile = async (userId) => {
  let profile = await profileRepo.findProfileByUserId(userId);

  if (!profile) {
    profile = await profileRepo.createProfile(userId);
  }
  if (profile.phone) {
    profile.phone = await decryption(profile.phone);
  }

  return profile;
};

export const updateProfile = async (userId, data) => {
  const updateData = { ...data };

  // encrypt phone before saving
  if (data.phone) {
    updateData.phone = await Encryption(data.phone);
  }

  const updated = await profileRepo.updateProfile(userId, updateData);

  return updated;
};

export const updateAvatar = async (userId, avatarUrl) => {
  return profileRepo.updateAvatar(userId, avatarUrl);
};

// عشان نستخدمها بعد register مباشرة
export const createProfileForUser = async (userId) => {
  return profileRepo.createProfile(userId);
};
