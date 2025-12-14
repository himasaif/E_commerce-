import { Router } from "express";
import * as authController from "./auth.controller.js";
import { validationMiddleware } from "../../middleware/validation.middleware.js";
import * as validationSchema from "../../validation/auth.validation.js";

const authRouter = Router();
authRouter.post(
  "/register",
  validationMiddleware(validationSchema.SignUpSchema),
  authController.register
);

authRouter.post("/verify-otp", authController.verifyOtp);

authRouter.post(
  "/login",
  validationMiddleware(validationSchema.LoginSchema),
  authController.login
);

authRouter.post("/refresh", authController.refreshToken);

authRouter.post("/logout", authController.logout);

authRouter.post("/google/register", authController.googleRegister);
authRouter.post("/google/login", authController.googleLogin);

export default authRouter;
