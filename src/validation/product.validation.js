import Joi from "joi";

export const createProduct = Joi.object({
  name: Joi.string().required(),
  price: Joi.number().required(),
  stock: Joi.number().required(),
  description: Joi.string().allow(""),
  categoryId: Joi.number().required(),
  types: Joi.string().allow(""), 
});

export const updateProduct = Joi.object({
  name: Joi.string(),
  price: Joi.number(),
  stock: Joi.number(),
  description: Joi.string().allow(""),
  categoryId: Joi.number(),
  types: Joi.string().allow(""),
});

export const queryProducts = Joi.object({
  search: Joi.string().allow(""),
  minPrice: Joi.number(),
  maxPrice: Joi.number(),
  sort: Joi.string().valid("price_asc", "price_desc", "newest", "oldest"),
  page: Joi.number(),
  limit: Joi.number(),
});

export const productId = Joi.object({
  id: Joi.number().required(),
});
