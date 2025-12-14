import { catchAsync } from "../../utils/error-handling.js";
import * as userService from "./user.service.js";

export const changePassword = catchAsync(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  await userService.changePassword(req.user.id, oldPassword, newPassword);

  res.status(200).json({
    success: true,
    message: "Password updated successfully",
  });
});

export const deleteAccount = catchAsync(async (req, res) => {
  await userService.deleteAccount(req.user.id);

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  res.status(200).json({
    success: true,
    message: "Account and authentication tokens deleted successfully",
  });
});
