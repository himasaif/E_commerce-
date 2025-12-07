    import * as categoryService from "./category.service.js";
import { catchAsync } from "../../utils/error-handling.js";

export const createCategory = catchAsync(async (req, res) => {
  const category = await categoryService.createCategory(req.body);

  res.status(201).json({
    status: "success",
    message: "Category created",
    data: category,
  });
});

export const getAllCategories = catchAsync(async (req, res) => {
  const data = await categoryService.getAllCategories();
  res.status(200).json({ status: "success", data });
});

export const getMainCategories = catchAsync(async (req, res) => {
  const data = await categoryService.getMainCategories();
  res.status(200).json({ status: "success", data });
});

export const getSubCategories = catchAsync(async (req, res) => {
  const parentId = Number(req.params.id);
  const data = await categoryService.getSubCategories(parentId);

  res.status(200).json({ status: "success", data });
});

export const updateCategory = catchAsync(async (req, res) => {
  const updated = await categoryService.updateCategory(
    Number(req.params.id),
    req.body
  );

  res.status(200).json({
    status: "success",
    message: "Category updated",
    data: updated,
  });
});

export const deleteCategory = catchAsync(async (req, res) => {
  await categoryService.deleteCategory(Number(req.params.id));

  res.status(200).json({
    status: "success",
    message: "Category deleted",
  });
});
