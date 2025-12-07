import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { validationMiddleware } from "../../middleware/validation.middleware.js"

import * as userValidation from "../../validation/user.validation.js"
import * as userController from "./user.controller.js";

const userRouter = Router();

// CHANGE PASSWORD
userRouter.put(
  "/change-password",
  authMiddleware,
  validationMiddleware(userValidation.changePasswordSchema),
  userController.changePassword
);

// DELETE ACCOUNT
userRouter.delete(
  "/account",
  authMiddleware,
  userController.deleteAccount
);

export default userRouter;
