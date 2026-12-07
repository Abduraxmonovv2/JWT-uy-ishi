import Joi from "joi";

export const machineLearningSchema = Joi.object({
    info: Joi.string().required(),
    price: Joi.string().required(),
    dastur_tarkibi: Joi.string().required()
});

export const idSchema = Joi.object({
    id: Joi.number().integer().positive().required()
});
