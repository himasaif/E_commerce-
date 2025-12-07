import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import {validationMiddleware } from "../../middleware/validation.middleware.js";
import { upload } from "../../middleware/upload.middleware.js";

import * as profileController from "./profile.controller.js";
import { updateProfileSchema } from "../../validation/profile.validation.js";

const router = Router();

router.get("/profile", authMiddleware, profileController.getProfile);

router.put(
  "/update-profile",
  authMiddleware,
  validationMiddleware(updateProfileSchema),
  profileController.updateProfile
);

router.put(
  "/avatar",
  authMiddleware,
  upload.single("avatar"),
  profileController.updateAvatar
);

export default router;
