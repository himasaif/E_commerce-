import Joi from "joi";

export const changePasswordSchema = Joi.object({
  oldPassword: Joi.string().required(),

  newPassword: Joi.string()
    .pattern(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#^(){}\[\]\-_])[A-Za-z\d@$!%*?&.#^(){}\[\]\-_]{8,}$/
    )
    .required()
    .messages({
      "string.pattern.base":
        "Password must include uppercase, lowercase, number and special character",
    }),
});
  