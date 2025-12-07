import { AppError } from "../utils/appError.js";

// Validate Body
export const validateBody = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) return next(new AppError(error.details[0].message, 400));
    next();
  };
};

// Validate Query
export const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.query, { abortEarly: false });
    if (error) return next(new AppError(error.details[0].message, 400));
    next();
  };
};

// Validate Params
export const validateParams = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.params, { abortEarly: false });
    if (error) return next(new AppError(error.details[0].message, 400));
    next();
  };
};

// 🔥 دعم للنسخة القديمة التي يستخدمها auth.routes.js
export const validationMiddleware = validateBody;
