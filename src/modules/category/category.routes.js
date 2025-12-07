import { Router } from "express";
import { validationMiddleware } from "../../middleware/validation.middleware.js";
import * as categoryValidation from "../../validation/category.validation.js";
import * as categoryController from "./category.controller.js";

const catogryRouter = Router();

catogryRouter.post(
  "/createCategory",
  validationMiddleware(categoryValidation.categorySchema),
  categoryController.createCategory
);

catogryRouter.get("/getAllCategories", categoryController.getAllCategories);
catogryRouter.get("/main-Ctogry", categoryController.getMainCategories);
catogryRouter.get("/sub-catogry/:id", categoryController.getSubCategories);

catogryRouter.put(
  "/update-catogry/:id",
  validationMiddleware(categoryValidation.categorySchema),
  categoryController.updateCategory
);

catogryRouter.delete("/detete-catogry/:id", categoryController.deleteCategory);

export default catogryRouter;
