import { pool } from "../config/db.js";

class BizHaqimizda {
    async getAll(req, res){
        try{
            const result = await pool.query('SELECT * FROM biz_haqimizda')
            res.status(200).json({
                success: true,
                data: result.rows
})
}catch(err){
        res.status(500).json({
            success: false,
            message: 'Information not found'
        })
    }
}
}

export default new BizHaqimizda()