import Joi from "joi";

export const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(255).required(),
  price: Joi.number().min(0).required(),
  stock: Joi.number().integer().min(0).required(),
  status: Joi.string().valid("active", "inactive").required(),
});

export const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(255).optional(),
  price: Joi.number().min(0).optional(),
  stock: Joi.number().integer().min(0).optional(),
  status: Joi.string().valid("active", "inactive").optional(),
});
