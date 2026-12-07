import { Router } from "express";
import bizHaqimizdaController from "../controller/biz_haqimizda.controller.js"


const bizHaqimizdaRouter=new Router()

bizHaqimizdaRouter.get("/", bizHaqimizdaController.getAll)

export {
    bizHaqimizdaRouter
}