import Joi from "joi";

export const kurslarSchema = Joi.object({
    title: Joi.string().required(),
    info: Joi.string().required(),
    price: Joi.string().required(),
    dastur_tarkibi: Joi.string().required(),
    konikmalar: Joi.string().optional()
});

export const kursMalumotSchema = Joi.object({
    info: Joi.string().required(),
    price: Joi.string().required(),
    dastur_tarkibi: Joi.string().required(),
    konikmalar: Joi.string().optional()
});

export const idSchema = Joi.object({
    id: Joi.number().integer().positive().required()
});
