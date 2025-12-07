import { catchAsync } from "../../utils/error-handling.js";
import * as profileService from "./profile.service.js";
import { uploadToCloudinary } from "../../utils/uploadToCloudinary.utils.js";
import { AppError } from "../../utils/appError.js";

// GET PROFILE
export const getProfile = catchAsync(async (req, res) => {
  const data = await profileService.getProfile(req.user.id);

  res.status(200).json({
    success: true,
    data,
  });
});

// UPDATE PROFILE DATA
export const updateProfile = catchAsync(async (req, res) => {
  const data = await profileService.updateProfile(req.user.id, req.body);

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data,
  });
});

// UPDATE AVATAR
export const updateAvatar = catchAsync(async (req, res) => {
  if (!req.file) {
    throw new AppError("Please upload an image", 400);
  }

  const imageUrl = await uploadToCloudinary(req.file.buffer, "avatars");

  const data = await profileService.updateAvatar(req.user.id, imageUrl);

  res.status(200).json({
    success: true,
    message: "Avatar updated successfully",
    data,
  });
});
