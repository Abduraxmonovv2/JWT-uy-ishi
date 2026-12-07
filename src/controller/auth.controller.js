import { pool } from "../config/db.js";
import bcrypt from "bcrypt"
import { registerSchema, loginSchema } from "../validation/auth.validation.js";
import { generateToken } from "../utils/jwt.js"

class Authcontroller{
    async register(req, res){
        try{
            const {error, value}= registerSchema.validate(req.body)

            if(error){
                return res.status(400).json({
                    success:false,
                    message:"validation xatosi"
                })
            }
            const {name, email, password}=value
            const users = await pool.query(
    "SELECT * FROM users"
);

const existUser = users.rows.find((el) => el.email === email);

if (existUser) {
    return res.status(409).json({
        success: false,
        message: "Bu email allaqachon ro'yxatdan o'tgan"
    });
}

            const hashedPassword =await bcrypt.hash(password, 10)
            console.log(hashedPassword)
            const result =await pool.query(
                `INSERT INTO users (name, email, password)
                VALUES ($1, $2, $3)
                RETURNING id, name, email`,
                [name, email, hashedPassword]
            )

            res.status(201).json({
                success:true,
                data:result.rows[0]
            })
        }catch(err){
            res.status(500).json({
                success:false,
                message: err.message
            })
        }
    }
    async login(req, res) {
        try {
            const { error, value } = loginSchema.validate(req.body);

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: "Validation error"
                });
            }

            const { email, password } = value;

            const result = await pool.query(
                "SELECT * FROM users WHERE email = $1",
                [email]
            );

            if (result.rows.length === 0) {
    return res.status(400).json({
        success: false,
        message: "Login yoki parol xato"
    });
}

            const user = result.rows[0];

            if (await bcrypt.compare(password, user.password) === false) {
    return res.status(400).json({
        success: false,
        message: "Login yoki parol xato"
    });
}
const token = generateToken({
    id: user.id,
    email: user.email
});

            res.status(200).json({
                success: true,
                message: "Login successful",
                data: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                },
                token
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }

    async me(req, res){
        const result=await pool.query('SELECT id,name,email FROM users WHERE id=$1', [req.user.id])

        const user=result.rows[0]

        if(!user){
            return res.status(401).json({
                success:false,
                message:"Foydalanuvchi mavjud emas"
            })
        }else{
            return res.status(200).json({
                success:true,
                message:"Tasdiqlandi"
            })
        }
    }
}

export default new Authcontroller();

