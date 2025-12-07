import Joi from "joi";

export const updateProfileSchema = Joi.object({
  phone: Joi.string()
    .pattern(/^01[0-9]{9}$/)
    .optional()
    .messages({
      "string.pattern.base": "Phone must be a valid Egyptian number",
    }),

  gender: Joi.string().valid("male", "female").optional(),

  birthDate: Joi.date().iso().optional(),

  bio: Joi.string().max(300).optional(),
});
    