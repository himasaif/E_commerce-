import * as categoryRepo from "./catogry.repository.js";
import { AppError } from "../../utils/appError.js";

export const createCategory = (data) => {
  return categoryRepo.createCategory(data);
};

export const getAllCategories = () => {
  return categoryRepo.getAll();
};

export const getMainCategories = () => {
  return categoryRepo.getMainCategories();
};

export const getSubCategories = (parentId) => {
  return categoryRepo.getSubCategories(parentId);
};

export const updateCategory = async (id, data) => {
  const category = await categoryRepo.findById(id);
  if (!category) throw new AppError("Category not found", 404);

  return categoryRepo.updateCategory(id, data);
};

export const deleteCategory = async (id) => {
  const category = await categoryRepo.findById(id);
  if (!category) throw new AppError("Category not found", 404);

  return categoryRepo.deleteCategory(id);
};
