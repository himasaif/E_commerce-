import bcrypt from "bcrypt";
import * as userRepo from "./user.repository.js";
import { AppError } from "../../utils/appError.js";

// CHANGE PASSWORD
export const changePassword = async (userId, oldPassword, newPassword) => {
  const user = await userRepo.findUserById(userId);
  if (!user) throw new AppError("User not found", 404);

  const isMatch = await bcrypt.compare(oldPassword, user.password);
  if (!isMatch) throw new AppError("Incorrect old password", 400);

  const hashedPassword = await bcrypt.hash(
    newPassword,
    Number(process.env.SALT_ROUNDS)
  );

  await userRepo.changePassword(userId, hashedPassword);

  return { message: "Password updated successfully" };
};

// DELETE ACCOUNT
export const deleteAccount = async (userId) => {
  const user = await userRepo.findUserById(userId);
  if (!user) throw new AppError("User not found", 404);

  await userRepo.deleteUserFull(userId);

  return { message: "Account deleted successfully" };
};
