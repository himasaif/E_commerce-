// src/validation/order.validation.js
import Joi from "joi";
import { AppError } from "../utils/appError.js";

const validate = (schema, data) => {
  const { error, value } = schema.validate(data, { abortEarly: false });
  if (error) {
    const message = error.details.map((d) => d.message).join(", ");
    throw new AppError(message, 400);
  }
  return value;
};

export const validateCreateOrder = (body) => {
  return validate(
    Joi.object({
      addressId: Joi.number().integer().positive().required().messages({
        "any.required": "addressId is required",
        "number.base": "addressId must be a valid number",
      }),
    }),
    body
  );
};

export const validateGetOrder = (params) => {
  return validate(
    Joi.object({
      orderId: Joi.number().integer().positive().required().messages({
        "any.required": "orderId is required",
        "number.base": "orderId must be a valid number",
      }),
    }),
    params
  );
};

export const validateCancelOrder = (params) => {
  return validate(
    Joi.object({
      orderId: Joi.number().integer().positive().required().messages({
        "any.required": "orderId is required",
        "number.base": "orderId must be a valid number",
      }),
    }),
    params
  );
};
