import * as productRepo from "./product.repository.js";
import { uploadToCloudinary } from "../../utils/uploadToCloudinary.utils.js";
import { deleteFromCloudinary } from "../../utils/deleteFromCloudinary.utils.js"; 
import { AppError } from "../../utils/appError.js";

// --------------------------------------------
// CREATE PRODUCT
// --------------------------------------------
export const createProduct = async (data, files) => {
  let types = [];

  // Parse types JSON if exists
  if (data.types) {
    try {
      types = JSON.parse(data.types);
      if (!Array.isArray(types)) throw new Error();
    } catch {
      throw new AppError("Invalid format for 'types'. Must be an array.", 400);
    }
  }

  // Upload images
  let images = [];
  if (files?.length > 0) {
    for (const file of files) {
      const { url, publicId } = await uploadToCloudinary(file.buffer, "products");
      images.push({ url, publicId });
    }
  }

  return productRepo.createProduct({
    name: data.name,
    price: Number(data.price),
    stock: Number(data.stock),
    description: data.description,
    categoryId: Number(data.categoryId),
    images,
    types,
  });
};

// --------------------------------------------
// GET ALL PRODUCTS
// --------------------------------------------
export const getAllProducts = async (query) => {
  return await productRepo.getAllProducts(query);
};

// --------------------------------------------
// GET SINGLE PRODUCT
// --------------------------------------------
export const getProduct = async (id) => {
  const product = await productRepo.getProductById(id);
  if (!product) throw new AppError("Product not found", 404);

  return product;
};

// --------------------------------------------
// UPDATE PRODUCT — (FULL PROFESSIONAL LOGIC)
// --------------------------------------------
export const updateProduct = async (id, data, files) => {
  id = Number(id);

  // -------------------------------
  // NORMALIZE images.remove COMING FROM POSTMAN
  // -------------------------------
  if (data["images.remove"]) {
    try {
      // لو قيمة واحدة زي "4" خليها Array
      const arr = Array.isArray(data["images.remove"])
        ? data["images.remove"]
        : [data["images.remove"]];

      data.images = {
        remove: arr.map((v) => Number(v)),
      };
    } catch {
      throw new AppError("Invalid images.remove format", 400);
    }
  }

  // -------------------------------
  // GET PRODUCT
  // -------------------------------
  const product = await productRepo.getProductWithImages(id);
  if (!product) throw new AppError("Product not found", 404);

  // -------------------------------
  // 1) REMOVE OLD IMAGES
  // -------------------------------
  if (data.images && data.images.remove) {
    const removeIds = data.images.remove;

    const imagesToRemove = product.images.filter((img) =>
      removeIds.includes(img.id)
    );

    for (const img of imagesToRemove) {
      if (img.publicId) {
        await deleteFromCloudinary(img.publicId);
      }
    }

    await productRepo.deleteImagesByIds(removeIds);
  }

  // -------------------------------
  // 2) UPLOAD NEW IMAGES
  // -------------------------------
  if (files?.length > 0) {
    let newImages = [];

    for (const file of files) {
      const { url, publicId } = await uploadToCloudinary(
        file.buffer,
        "products"
      );
      newImages.push({ url, publicId });
    }

    await productRepo.createImages(id, newImages);
  }

  // -------------------------------
  // 3) UPDATE PRODUCT TYPES
  // -------------------------------
  if (data.types) {
    let parsedTypes = [];

    try {
      parsedTypes =
        typeof data.types === "string"
          ? JSON.parse(data.types)
          : data.types;

      if (!Array.isArray(parsedTypes)) throw new Error();
    } catch {
      throw new AppError("Invalid 'types'. Must be an array.", 400);
    }

    await productRepo.replaceTypes(id, parsedTypes);
  }

  // -------------------------------
  // 4) UPDATE PRODUCT FIELDS
  // -------------------------------
  const fields = {
    name: data.name,
    price: data.price ? Number(data.price) : undefined,
    stock: data.stock ? Number(data.stock) : undefined,
    description: data.description,
    categoryId: data.categoryId ? Number(data.categoryId) : undefined,
  };

  // Remove undefined fields
  Object.keys(fields).forEach((key) => {
    if (fields[key] === undefined) delete fields[key];
  });

  const updated = await productRepo.updateProductFields(id, fields);

  return updated;
};

// --------------------------------------------
// SOFT DELETE
// --------------------------------------------
export const softDeleteProduct = async (id) => {
  id = Number(id);

  const product = await productRepo.getProductById(id);
  if (!product) throw new AppError("Product not found", 404);

  if (product.isDeleted)
    throw new AppError("Product already deleted", 400);

  return productRepo.softDeleteProduct(id);
};
