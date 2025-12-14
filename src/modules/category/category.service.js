import * as categoryRepo from "./catogry.repository.js";
import { AppError } from "../../utils/appError.js";

const normalize = (s = "") => s.trim().toLowerCase().replace(/\s+/g, " ");

export const createCategory = async (data) => {
  const name = normalize(data.name);
  if (!name) throw new AppError("Category name is required", 400);

  const parentId =
    data.parentId === undefined || data.parentId === null
      ? null
      : Number(data.parentId);

  // ✅ منع التكرار: نفس الاسم تحت نفس الأب
  const existing = await categoryRepo.findByNameAndParentId(name, parentId);
  if (existing) throw new AppError("Category already exists", 409);

  return categoryRepo.createCategory({ name, parentId });
};

export const getAllCategories = () => categoryRepo.getAll();
export const getMainCategories = () => categoryRepo.getMainCategories();
export const getSubCategories = (parentId) => categoryRepo.getSubCategories(parentId);

export const updateCategory = async (id, data) => {
  const category = await categoryRepo.findById(id);
  if (!category) throw new AppError("Category not found", 404);

  // لو بتسمح بتعديل الاسم، طبّق normalize + check كمان هنا (اختياري)
  return categoryRepo.updateCategory(id, data);
};

export const deleteCategory = async (id) => {
  const category = await categoryRepo.findById(id);
  if (!category) throw new AppError("Category not found", 404);

  return categoryRepo.deleteCategory(id);
};
