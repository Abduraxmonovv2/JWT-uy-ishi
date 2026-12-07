import Joi from "joi";

export const dasturlashFoundationSchema = Joi.object({
    info: Joi.string().required(),
    price: Joi.string().required(),
    dastur_tarkibi: Joi.string().required(),
    konikmalar: Joi.string().optional()
});

export const idSchema = Joi.object({
    id: Joi.number().integer().positive().required()
});
