import Joi from "joi";

export const categorySchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  parentId: Joi.number().integer().allow(null),
});
