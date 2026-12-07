import { pool } from "../config/db.js";
import { kiberSchema, idSchema } from "../validation/kiber.validation.js";

class Kiber{
    async getAll(req, res){
   try{
     const kiber=await pool.query(
    'SELECT * FROM kurslar WHERE title = $1',
    ['Kiberxavfsizlik']
);
    res.status(200).json({
        success: true,
        data: kiber.rows
    })
   }catch(err){
    res.status(400).json({
        success: false,
        message: 'not found any kiber courses'
    })
   }
    }
    async getById(req, res) {
        try {
            const { error: idError } = idSchema.validate(req.params);
            if (idError) {
                return res.status(400).json({
                    success: false,
                    message: idError.details.map(item => item.message)
                });
            }

            const { id } = req.params;

            const result = await pool.query(
                'SELECT * FROM kurslar WHERE id = $1 AND title = $2',
                [id, 'Kiberxavfsizlik']
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Kiberxavfsizlik kursi topilmadi'
                });
            }

            res.status(200).json({
                success: true,
                data: result.rows[0]
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    async create(req, res) {
        try {
            const { error, value } = kiberSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true
            });

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details.map(item => item.message)
                });
            }

            const { info, price, dastur_tarkibi, konikmalar } = value;

            const result = await pool.query(
                `INSERT INTO kurslar
                (title, info, price, dastur_tarkibi, konikmalar)
                VALUES ($1, $2, $3, $4, $5)
                RETURNING *`,
                ['Kiberxavfsizlik', info, price, dastur_tarkibi, konikmalar]
            );

            res.status(201).json({
                success: true,
                data: result.rows[0]
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Kiberxavfsizlik kursi yaratilmadi'
            });
        }
    }

    async update(req, res) {
        try {
            const { error: idError } = idSchema.validate(req.params);
            if (idError) {
                return res.status(400).json({
                    success: false,
                    message: idError.details.map(item => item.message)
                });
            }

            const { id } = req.params;
            const { error, value } = kiberSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true
            });

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details.map(item => item.message)
                });
            }

            const { info, price, dastur_tarkibi, konikmalar } = value;

            const result = await pool.query(
                `UPDATE kurslar
                SET info = $1,
                    price = $2,
                    dastur_tarkibi = $3,
                    konikmalar = $4
                WHERE id = $5 AND title = $6
                RETURNING *`,
                [info, price, dastur_tarkibi, konikmalar, id, 'Kiberxavfsizlik']
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Kiberxavfsizlik kursi topilmadi'
                });
            }

            res.status(200).json({
                success: true,
                data: result.rows[0]
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Kiberxavfsizlik kursi yangilanmadi'
            });
        }
    }

    async delete(req, res) {
        try {
            const { error: idError } = idSchema.validate(req.params);
            if (idError) {
                return res.status(400).json({
                    success: false,
                    message: idError.details.map(item => item.message)
                });
            }

            const { id } = req.params;

            const result = await pool.query(
                `DELETE FROM kurslar
                WHERE id = $1 AND title = $2
                RETURNING *`,
                [id, 'Kiberxavfsizlik']
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Kiberxavfsizlik kursi topilmadi'
                });
            }

            res.status(200).json({
                success: true,
                data: result.rows[0]
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Kiberxavfsizlik kursi ochirilmadi'
            });
        }
    }
}


export default new Kiber()