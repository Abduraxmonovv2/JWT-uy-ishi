import jwt from "jsonwebtoken"
import { config } from "dotenv"
config()


const secret=process.env.JWT_SECRET
const expiresIn=process.env.JWT_EXPIRES_IN

const generateToken=(payload)=>jwt.sign(payload,secret,{expiresIn})
const verifyToken=(token)=>jwt.verify(token,secret)

export{
    generateToken,
    verifyToken
}