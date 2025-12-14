import Joi from "joi";
import { AppError } from "../utils/appError.js";

const validate = (schema, data) => {
  const { error, value } = schema.validate(data, { abortEarly: false });
  if (error) throw new AppError(error.details[0].message, 400);
  return value;
};

export const validateAddToCart = (body) => {
  return validate(
    Joi.object({
      productId: Joi.number().integer().positive().required(),
      quantity: Joi.number().integer().min(1).required(),
    }),
    body
  );
};

export const validateUpdateQuantity = (body) => {
  return validate(
    Joi.object({
      cartItemId: Joi.number().integer().positive().required(),
      quantity: Joi.number().integer().min(0).required(),
    }),
    body
  );
};

export const validateRemoveItem = (params) => {
  return validate(
    Joi.object({
      cartItemId: Joi.number().integer().positive().required(),
    }),
    params
  );
};

export const validateClearCart = (params) => {
  return validate(
    Joi.object({
      cartId: Joi.number().integer().positive(),
    }),
    params
  );
};
