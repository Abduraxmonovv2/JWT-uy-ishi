import { pool } from "../config/db.js";

class FAQ {
    async getAll(req, res){
        try{
        const faq = await pool.query('SELECT * FROM faq');

         res.status(200).json({
            success: true,
            data: faq.rows
})
}catch(err){
        res.status(500).json({
            success: false,
            message: 'FAQ not found'
     })
   }
 }
}

export default new FAQ()