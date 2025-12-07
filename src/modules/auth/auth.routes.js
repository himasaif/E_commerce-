import { Router } from "express";
import * as authController from "./auth.controller.js";
import { validationMiddleware } from "../../middleware/validation.middleware.js";
import * as validationSchema from "../../validation/auth.validation.js";

const authRouter = Router();

/* ===============================
            REGISTER
================================*/
authRouter.post(
  "/register",
  validationMiddleware(validationSchema.SignUpSchema),
  authController.register
);

/* ===============================
          VERIFY OTP
================================*/
authRouter.post("/verify-otp", authController.verifyOtp);

/* ===============================
            LOGIN
================================*/
authRouter.post(
  "/login",
  validationMiddleware(validationSchema.LoginSchema),
  authController.login
);

/* ===============================
        REFRESH TOKEN (COOKIE)
================================*/
authRouter.post("/refresh", authController.refreshToken);

/* ===============================
            LOGOUT (COOKIE)
================================*/
authRouter.post("/logout", authController.logout);

/* ===============================
       GOOGLE REGISTER 🟢
================================*/
authRouter.post("/google/register", authController.googleRegister);

/* ===============================
         GOOGLE LOGIN 🔵
================================*/
authRouter.post("/google/login", authController.googleLogin);

export default authRouter;
