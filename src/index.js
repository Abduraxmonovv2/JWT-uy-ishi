
import express from "express";
import { config } from "dotenv";
import { kurslarRouter } from "./routes/kurslar.routes.js";
import { blogRouter } from "./routes/blog.routes.js";
import { faqRouter } from "./routes/faq.routes.js";
import { bizHaqimizdaRouter } from "./routes/biz_haqimizda.routes.js";
import authRoutes from "./routes/auth.routes.js";
config()


const port=process.env.PORT || 3001
const app=express()
app.use(express.json());

app.use('/kurslar', kurslarRouter)
app.use("/auth", authRoutes)
app.use('/blog', blogRouter)
app.use('/faq', faqRouter)
app.use('/biz_haqimizda', bizHaqimizdaRouter)

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
});

