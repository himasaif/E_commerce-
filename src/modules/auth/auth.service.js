import jwt from "jsonwebtoken";
import { Encryption } from "../../utils/encryption.utils.js";
import * as authRepository from "./auth.repository.js";
import bcrypt from "bcrypt";
import { emitter } from "../../services/send-email.js";
import {
  generateAccessToken,
  generateRefreshToken,
  regenerateAccessToken,
  verifyRefreshToken,
} from "../../utils/token.utils.js";
import { generateOTP } from "../../utils/otp.utils.js";
import { setRefreshTokenCookie, clearRefreshTokenCookie } from "../../utils/cookies.utils.js";
import { AppError } from "../../utils/appError.js";
import { OAuth2Client } from "google-auth-library";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/* ========================= REGISTER ========================= */
export const registerUser = async (data) => {
  const { name, email, password, confirmPassword, phone } = data;

  if (!name || !email || !password || !confirmPassword || !phone) {
    throw new AppError("All fields are required", 400);
  }

  if (password !== confirmPassword) {
    throw new AppError("Passwords do not match", 400);
  }

  const userExist = await authRepository.findUserByEmail(email);
  if (userExist) {
    throw new AppError("User already exists", 409);
  }

  const hashPassword = await bcrypt.hash(
    password,
    Number(process.env.SALT_ROUNDS)
  );

  const encryptedPhone = await Encryption(phone);

  const otp = generateOTP();
  const hashedOtp = await bcrypt.hash(otp.toString(), Number(process.env.SALT_ROUNDS));

  const user = await authRepository.createUser({
    name,
    email,
    password: hashPassword,
    phone: encryptedPhone,
    isVerified: false,
    confirmOtp: hashedOtp,
  });

  emitter.emit("sendEmail", {
    to: email,
    subject: "Verify your email",
    html: `<h2>Your OTP is: <b>${otp}</b></h2>`,
    text: `Your verification code is: ${otp}`,
  });

  return {
    message: "Account created. Please check your email for OTP.",
    userId: user.id,
  };
};


/* ========================= VERIFY OTP ========================= */
export const verifyOtpService = async (otp, email) => {
  const user = await authRepository.findNotVerifiedUserByEmail(email);

  if (!user) throw new AppError("User not found or already verified", 400);

  const isValid = await bcrypt.compare(otp.toString(), user.confirmOtp);
  if (!isValid) throw new AppError("Invalid OTP", 400);

  await authRepository.verifyUser(user.id);

  return { success: true, message: "Email verified successfully" };
};


/* ========================= LOGIN (SET COOKIE) ========================= */
export const loginUser = async (req, email, password) => {
  const user = await authRepository.findUserByEmail(email);
  if (!user) throw new AppError("Invalid email or password", 400);

  if (!user.isVerified) {
    throw new AppError("Please verify your email before logging in", 403);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError("Invalid email or password", 400);

  const accessToken = generateAccessToken({ id: user.id, email: user.email });
  const refreshToken = generateRefreshToken({ id: user.id, email: user.email });

  // set cookie
  setRefreshTokenCookie(req.res, refreshToken);

  return {
    success: true,
    message: "Login successful",
    accessToken,
    user: { id: user.id, name: user.name, email: user.email },
  };
};


/* ========================= REFRESH TOKEN (FROM COOKIES) ========================= */
export const refreshTokenService = async (req) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    throw new AppError("Refresh token missing", 400);
  }

  const blacklisted = await authRepository.isTokenBlacklisted(refreshToken);
  if (blacklisted) throw new AppError("Refresh token expired or revoked", 401);

  const newAccess = regenerateAccessToken(refreshToken);
  if (!newAccess) throw new AppError("Invalid refresh token", 401);

  return { success: true, accessToken: newAccess };
};


/* ========================= LOGOUT (CLEAR COOKIE + BLACKLIST) ========================= */
export const logoutUser = async (req) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    throw new AppError("Refresh token missing", 400);
  }

  const decoded = verifyRefreshToken(refreshToken);
  if (!decoded) throw new AppError("Invalid refresh token", 401);

  const isBlacklisted = await authRepository.isTokenBlacklisted(refreshToken);
  if (!isBlacklisted) {
    const expiresAt = new Date(decoded.exp * 1000);
    await authRepository.addTokenToBlacklist(refreshToken, decoded.id, expiresAt);
  }

  clearRefreshTokenCookie(req.res);

  return { success: true, message: "Logged out successfully" };
};


/* ========================= GOOGLE REGISTER (COOKIE) ========================= */
export const googleRegisterService = async (req, idToken) => {
  if (!idToken) throw new AppError("Google token is required", 400);

  const ticket = await googleClient.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();
  const { email, name, picture, sub: googleId } = payload;

  let user = await authRepository.findUserByEmail(email);
  if (user) throw new AppError("This email already exists.", 400);

  user = await authRepository.createUser({
    name,
    email,
    password: null,
    phone: null,
    isVerified: true,
    confirmOtp: null,
    googleId,
    avatar: picture,
  });

  const accessToken = generateAccessToken({ id: user.id, email: user.email });
  const refreshToken = generateRefreshToken({ id: user.id, email: user.email });

  setRefreshTokenCookie(req.res, refreshToken);

  return { success: true, message: "Google register successful", accessToken, user };
};


/* ========================= GOOGLE LOGIN (COOKIE) ========================= */
export const googleLoginService = async (req, idToken) => {
  if (!idToken) throw new AppError("Google token is required", 400);

  const ticket = await googleClient.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();
  const { email, name, picture } = payload;

  let user = await authRepository.findUserByEmail(email);
  if (!user) throw new AppError("No account found. Register first.", 404);

  if (!user.googleId) {
    throw new AppError("Email registered manually. Use password login.", 400);
  }

  const accessToken = generateAccessToken({ id: user.id, email: user.email });
  const refreshToken = generateRefreshToken({ id: user.id, email: user.email });

  setRefreshTokenCookie(req.res, refreshToken);

  return { success: true, message: "Google login successful", accessToken, user };
};
