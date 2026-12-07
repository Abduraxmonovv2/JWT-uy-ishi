import { Router } from "express";
import authController from "../controller/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
const authRouter=new Router();

authRouter
    .post("/register", authController.register)
    .post("/login", authController.login)
    .get('/me', authMiddleware,authController.me)

export default authRouter