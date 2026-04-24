import Joi from "joi";

export const createOrderSchema = Joi.object({
  userId: Joi.number().integer().required(),
  productId: Joi.number().integer().required(),
  quantity: Joi.number().integer().min(1).required(),
  status: Joi.string().valid("pending", "paid", "canceled").required(),
});

export const updateOrderSchema = Joi.object({
  userId: Joi.number().integer().optional(),
  productId: Joi.number().integer().optional(),
  quantity: Joi.number().integer().min(1).optional(),
  status: Joi.string().valid("pending", "paid", "canceled").optional(),
});
