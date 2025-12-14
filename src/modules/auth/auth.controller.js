import * as authService from "./auth.service.js";
import { catchAsync } from "../../utils/error-handling.js";

export const register = catchAsync(async (req, res, next) => {
  const result = await authService.registerUser(req.body);

  return res.status(201).json({
    success: true,
    message: result.message,
    userId: result.userId,
  });
});

export const verifyOtp = catchAsync(async (req, res, next) => {
  const { otp, email } = req.body;

  const result = await authService.verifyOtpService(otp, email);

  return res.status(200).json(result);
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;


  const result = await authService.loginUser(req, email, password);

  return res.status(200).json(result);
});

export const refreshToken = catchAsync(async (req, res, next) => {
  const result = await authService.refreshTokenService(req);

  return res.status(200).json(result);
});

export const logout = catchAsync(async (req, res, next) => {
  const result = await authService.logoutUser(req);

  return res.status(200).json(result);
});

export const googleRegister = catchAsync(async (req, res, next) => {
  const { idToken } = req.body;

  const result = await authService.googleRegisterService(req, idToken);

  return res.status(201).json(result);
});

export const googleLogin = catchAsync(async (req, res, next) => {
  const { idToken } = req.body;

  const result = await authService.googleLoginService(req, idToken);

  return res.status(200).json(result);
});
