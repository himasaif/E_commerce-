import Joi from "joi";

export const SignUpSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(30)
    .required()
    .messages({
      "string.empty": "Name is required",
      "string.min": "Name must be at least 3 characters",
      "string.max": "Name cannot exceed 30 characters"
    }),

  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.email": "Invalid email format",
      "string.empty": "Email is required",
    }),

  password: Joi.string()
    .pattern(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#^(){}\[\]\-_])[A-Za-z\d@$!%*?&.#^(){}\[\]\-_]{8,}$/
    )
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.pattern.base":
        "Password must be at least 8 characters and include uppercase, lowercase, number and special character",
    }),

  confirmPassword: Joi.any()
    .valid(Joi.ref("password"))
    .required()
    .messages({
      "any.only": "Passwords do not match",
      "any.required": "Confirm password is required",
    }),

  phone: Joi.string()
    .pattern(/^01[0-9]{9}$/)
    .required()
    .messages({
      "string.empty": "Phone is required",
      "string.pattern.base":
        "Phone number must be a valid Egyptian number (010xxxxxxxx)",
    }),
});

export const LoginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Invalid email format",
  }),

  password: Joi.string()
    .pattern(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#^(){}\[\]\-_])[A-Za-z\d@$!%*?&.#^(){}\[\]\-_]{8,}$/
    )
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.pattern.base":
        "Invalid password format",
    }),
});
