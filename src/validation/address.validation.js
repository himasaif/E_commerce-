import Joi from "joi";

export const addressSchema = Joi.object({
  city: Joi.string().min(2).max(40).required(),
  street: Joi.string().min(2).max(100).required(),
  building: Joi.string().max(50).optional(),
});
