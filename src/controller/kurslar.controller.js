import { pool } from "../config/db.js";
import { kurslarSchema, idSchema } from "../validation/kurslar.validation.js";

class Kurslar{
    async getAll(req, res){
   try{
     const kurslar=await pool.query('SELECT * FROM kurslar')

    res.status(200).json({
        success: true,
        data: kurslar.rows
    })
   }catch(err){
    res.status(400).json({
        success: false,
        message: 'not found any kurslar'
    })
   }
    }
    async getById(req, res){
        try {
            const { error: idError } = idSchema.validate(req.params);
            if (idError) {
                return res.status(400).json({
                    success: false,
                    message: idError.details.map(item => item.message)
                });
            }

            const { id } = req.params;

            const result=await pool.query(
                'SELECT * FROM kurslar WHERE id = $1',
                [id]
            )

            if(result.rows.length === 0){
                return res.status(404).json({
                    success: false,
                    message: 'kurslar topilmadi'
                })
            }

            res.status(200).json({
                success: true,
                data: result.rows[0]
            })
        }catch(err){
            res.status(500).json({
                success: false,
                message: 'Server error'
            })
        }
    }

    async create(req, res){
        try{
            const { error, value } = kurslarSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
});

if (error) {
    return res.status(400).json({
        success: false,
        message: error.details.map(item => item.message)
    });
}
            const { title, info, price, dastur_tarkibi, konikmalar } =value

            const result=await pool.query(
                `INSERT INTO kurslar (title, info, price, dastur_tarkibi, konikmalar)
                 VALUES ($1, $2, $3, $4, $5)
                 RETURNING *`,
                [title, info, price, dastur_tarkibi, konikmalar]
        )

            res.status(201).json({
                success: true,
                data: result.rows[0]
    })
}catch(err){
            res.status(500).json({
                success: false,
                message: 'kurs yaratilmadi'
            });
        }
    }

    async update(req, res){
        try{
            const { error, value } = kurslarSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
});

if (error) {
    return res.status(400).json({
        success: false,
        message: error.details.map(item => item.message)
    });
}
            const { error: idError } = idSchema.validate(req.params);
            if (idError) {
                return res.status(400).json({
                    success: false,
                    message: idError.details.map(item => item.message)
                });
            }

            const { id }=req.params
            const { title, info, price, dastur_tarkibi, konikmalar } =value

            const result=await pool.query(
                `UPDATE kurslar
                 SET title = $1,
                     info = $2,
                     price = $3,
                     dastur_tarkibi = $4,
                     konikmalar = $5
                 WHERE id = $6
                 RETURNING *`,
                [title, info, price, dastur_tarkibi, konikmalar, id]
        )

            if(result.rows.length === 0){
                return res.status(404).json({
                    success: false,
                    message: 'kurs topilmadi'
        })
    }

            res.status(200).json({
                success: true,
                data: result.rows[0]
})
}catch(err){
            res.status(500).json({
                success: false,
                message: 'Kurs yengilanmadi'
            })
        }
    }

    async delete(req, res){
        try{
            const { error: idError } = idSchema.validate(req.params);
            if (idError) {
                return res.status(400).json({
                    success: false,
                    message: idError.details.map(item => item.message)
                });
            }

            const { id }=req.params

            const result = await pool.query(
                'DELETE FROM kurslar WHERE id = $1 RETURNING *',
                [id]
)
            if(result.rows.length === 0){
                return res.status(404).json({
                    success: false,
                    message: 'kurs topilmadi'
    })
}
            res.status(200).json({
                success: true,
                data: result.rows[0]
})
}catch(err){
            res.status(500).json({
                success: false,
                message: 'kurs ochirilmadi'
        })
        }
    }
}

export default new Kurslar()