import Joi from "joi";

export const signUpSchema = Joi.object({
  email: Joi.string()
    .required()
    .min(6)
    .max(60)
    .email({
      tlds: { allow: ["com", "net"] },
    }),
  password: Joi.string()
    .required()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/),
});

export const signInSchema = Joi.object({
  email: Joi.string()
    .required()
    .min(6)
    .max(60)
    .email({
      tlds: ["com", "net"],
    }),
  password: Joi.string()
    .required()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/),
});
