import { verifyToken } from "../utils/jwt.js"


const authMiddleware=(req, res, next)=>{
    const authHeader=req.headers.authorization


    if( !authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401).json({
            success:false,
            message:"Token topilmadi"
        })
    }
    const token=authHeader.split(' ')[1]
    try{
        req.user=verifyToken(token)
        next()
    }catch(err){
        return res.status(401).json({
            success:false,
            message:"Token yaroqsiz yoki muddati tugagan"
        })
    }
}

export{
    authMiddleware
}