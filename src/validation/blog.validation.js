import Joi from "joi";

export const blogSchema = Joi.object({
    title: Joi.string().max(250).required(),
    category: Joi.string().max(100).optional(),
    description: Joi.string().optional(),
    content: Joi.string().allow(null, "").optional()
});

export const idSchema = Joi.object({
    id: Joi.number().integer().positive().required()
});
