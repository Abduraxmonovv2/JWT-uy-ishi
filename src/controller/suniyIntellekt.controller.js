
import { pool } from "../config/db.js";
import { suniyIntellektSchema, idSchema } from "../validation/suniyIntellekt.validation.js";

class SuniyIntellekt {
    async getAll(req, res) {
        try {
            const result = await pool.query(
                'SELECT * FROM kurslar WHERE title = $1',
                ['Suniy intellekt asoslari']
            );

            res.status(200).json({
                success: true,
                data: result.rows
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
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
                [id, 'Suniy intellekt asoslari']
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Suniy intellekt kursi topilmadi'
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
            const { error, value } = suniyIntellektSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true
            });

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details.map(item => item.message)
                });
            }

            const { info, price, dastur_tarkibi } = value;

            const result = await pool.query(
                `INSERT INTO kurslar
                (title, info, price, dastur_tarkibi)
                VALUES ($1, $2, $3, $4)
                RETURNING *`,
                [
                    'Suniy intellekt asoslari',
                    info,
                    price,
                    dastur_tarkibi
                ]
            );

            res.status(201).json({
                success: true,
                data: result.rows[0]
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Suniy intellekt kursi yaratilmadi'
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
            const { error, value } = suniyIntellektSchema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true
            });

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details.map(item => item.message)
                });
            }

            const { info, price, dastur_tarkibi } = value;

            const result = await pool.query(
                `UPDATE kurslar
                SET info = $1,
                    price = $2,
                    dastur_tarkibi = $3
                WHERE id = $4 AND title = $5
                RETURNING *`,
                [
                    info,
                    price,
                    dastur_tarkibi,
                    id,
                    'Suniy intellekt asoslari'
                ]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Suniy intellekt kursi topilmadi'
                });
            }

            res.status(200).json({
                success: true,
                data: result.rows[0]
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Suniy intellekt kursi yangilanmadi'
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
                [id, 'Suniy intellekt asoslari']
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Suniy intellekt kursi topilmadi'
                });
            }

            res.status(200).json({
                success: true,
                data: result.rows[0]
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Suniy intellekt kursi ochirilmadi'
            });
        }
    }
}

export default new SuniyIntellekt()
