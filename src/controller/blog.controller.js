import { pool } from "../config/db.js";
import { blogSchema, idSchema } from "../validation/blog.validation.js";

class Blog {
    async getAll(req, res){
        try{
        const blog = await pool.query('SELECT * FROM blog')
        res.status(200).json({
            success: true,
            data: blog.rows
})
}catch(err){
        res.status(500).json({
            success: false,
            message: 'Blogs topilmadi'
        })
    }
 }
 async getById(req, res){
    try{
        const { error: idError } = idSchema.validate(req.params)
        if(idError){
            return res.status(400).json({
                success: false,
                message: idError.details.map(item => item.message)
            })
        }
        const { id }=req.params

        const result = await pool.query(
            'SELECT * FROM blog WHERE id = $1',
            [id]
)
        if(result.rows.length === 0){
            return res.status(404).json({
                success: false,
                message: 'Blog topilmadi'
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
        const { error, value } = blogSchema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        })

        if(error){
            return res.status(400).json({
                success: false,
                message: error.details.map(item => item.message)
            })
        }

        const { title, category, description, content }=value

        const result=await pool.query(
            `INSERT INTO blog (title, category, description, content)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [title, category, description, content]
)

        res.status(201).json({
            success: true,
            data: result.rows[0]
})
}catch(err){
        res.status(500).json({
            success: false,
            message: 'Blog yaratilmadi'
        })
    }
}
async update(req, res){
    try{
        const { error: idError } = idSchema.validate(req.params)
        if(idError){
            return res.status(400).json({
                success: false,
                message: idError.details.map(item => item.message)
            })
        }
        const { id }=req.params
        const { error, value } = blogSchema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        })

        if(error){
            return res.status(400).json({
                success: false,
                message: error.details.map(item => item.message)
            })
        }

        const { title, category, description, content }=value

        const result = await pool.query(
            `UPDATE blog
             SET title = $1, category = $2, description = $3, content = $4
             WHERE id = $5
             RETURNING *`,
            [title, category, description, content, id]
)

        if(result.rows.length === 0){
            return res.status(404).json({
                success: false,
                message: 'Blog topilmadi'
    })
}

        res.status(200).json({
            success: true,
            data: result.rows[0]
})
}catch(err){
        res.status(500).json({
            success: false,
            message: 'Blog yengilanmadi'
        })
    }
}
async delete(req, res){
    try{
        const { error: idError } = idSchema.validate(req.params)
        if(idError){
            return res.status(400).json({
                success: false,
                message: idError.details.map(item => item.message)
            })
        }
        const { id }=req.params

        const result = await pool.query(
            'DELETE FROM blog WHERE id = $1 RETURNING *',
            [id]
)

        if(result.rows.length === 0){
            return res.status(404).json({
                success: false,
                message: 'Blog topilmadi'
    })
}
        res.status(200).json({
            success: true,
            data: result.rows[0]
})
}catch(err){
        res.status(500).json({
            success: false,
            message: 'Blog ochirilmadi'
        })
    }
}
}

export default new Blog()