import * as authService from "./auth.service.js";
import { catchAsync } from "../../utils/error-handling.js";

/* ===============================
            REGISTER
================================*/
export const register = catchAsync(async (req, res, next) => {
  const result = await authService.registerUser(req.body);

  return res.status(201).json({
    success: true,
    message: result.message,
    userId: result.userId,
  });
});

/* ===============================
         VERIFY OTP
================================*/
export const verifyOtp = catchAsync(async (req, res, next) => {
  const { otp, email } = req.body;

  const result = await authService.verifyOtpService(otp, email);

  return res.status(200).json(result);
});

/* ===============================
            LOGIN (SET COOKIE)
================================*/
export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // لازم تبعت req و res للـ service
  const result = await authService.loginUser(req, email, password);

  return res.status(200).json(result);
});

/* ===============================
       REFRESH TOKEN (COOKIE)
================================*/
export const refreshToken = catchAsync(async (req, res, next) => {
  const result = await authService.refreshTokenService(req);

  return res.status(200).json(result);
});

/* ===============================
            LOGOUT (COOKIE)
================================*/
export const logout = catchAsync(async (req, res, next) => {
  const result = await authService.logoutUser(req);

  return res.status(200).json(result);
});

/* ===============================
      GOOGLE REGISTER (COOKIE)
================================*/
export const googleRegister = catchAsync(async (req, res, next) => {
  const { idToken } = req.body;

  const result = await authService.googleRegisterService(req, idToken);

  return res.status(201).json(result);
});

/* ===============================
        GOOGLE LOGIN (COOKIE)
================================*/
export const googleLogin = catchAsync(async (req, res, next) => {
  const { idToken } = req.body;

  const result = await authService.googleLoginService(req, idToken);

  return res.status(200).json(result);
});
