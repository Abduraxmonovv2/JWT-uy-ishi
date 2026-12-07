import { Router } from "express"
import blogController from "../controller/blog.controller.js";


const blogRouter = new Router()

blogRouter
    .get("/", blogController.getAll)
    .get("/:id", blogController.getById)
    .post("/", blogController.create)
    .put("/:id", blogController.update)
    .delete("/:id", blogController.delete);


export {
    blogRouter
}