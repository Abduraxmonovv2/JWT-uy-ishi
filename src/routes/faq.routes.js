import { Router } from "express";
import faqController from "../controller/faq.controller.js";



const faqRouter=new Router()

faqRouter.get("/", faqController.getAll)


export {
    faqRouter
}