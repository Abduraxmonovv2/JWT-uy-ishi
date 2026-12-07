import { pool } from "../config/db.js";
import { machineLearningSchema, idSchema } from "../validation/machineLearning.validation.js";

class MachineLearning {
    async getAll(req, res) {
        try {
            const result = await pool.query(
                'SELECT * FROM kurslar WHERE title = $1',
                ['Machine Learning']
            );

            res.status(200).json({
                success: true,
                data: result.rows
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Serverda xatolik'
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
                [id, 'Machine Learning']
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Kurs topilmadi'
                });
            }

            res.status(200).json({
                success: true,
                data: result.rows[0]
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Serverda xatolik'
            });
        }
    }

    async create(req, res) {
        try {
            const { error, value } = machineLearningSchema.validate(req.body, {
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
                `INSERT INTO kurslar (title, info, price, dastur_tarkibi)
                 VALUES ($1, $2, $3, $4)
                 RETURNING *`,
                ['Machine Learning', info, price, dastur_tarkibi]
            );

            res.status(201).json({
                success: true,
                data: result.rows[0]
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Kurs yaratishda xatolik'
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
            const { error, value } = machineLearningSchema.validate(req.body, {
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
                [info, price, dastur_tarkibi, id, 'Machine Learning']
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Kurs topilmadi'
                });
            }

            res.status(200).json({
                success: true,
                data: result.rows[0]
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Kursni yangilashda xatolik'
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
                'DELETE FROM kurslar WHERE id = $1 AND title = $2 RETURNING *',
                [id, 'Machine Learning']
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Kurs topilmadi'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Kurs ochirildi',
                data: result.rows[0]
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message: 'Kursni ochirishda xatolik'
            });
        }
    }
}

export default new MachineLearning()