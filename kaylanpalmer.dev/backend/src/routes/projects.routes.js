import express from 'express';
import { pool } from '../db/pool.js';

const router = express.Router();

router.get('/', async (_, res, next) => {
    try {
        const { rows } = await pool.query(`
      SELECT 
        p.*,
        array_agg(ps.technology) AS stack
      FROM projects p
      LEFT JOIN project_stack ps ON ps.project_id = p.id
      GROUP BY p.id
      ORDER BY p.featured DESC, p.created_at DESC
    `);

        res.json(rows);
    } catch (err) {
        next(err);
    }
});

router.get('/:slug', async (req, res, next) => {
    try {
        const { slug } = req.params;

        const { rows } = await pool.query(`
      SELECT 
        p.*,
        array_agg(ps.technology) AS stack
      FROM projects p
      LEFT JOIN project_stack ps ON ps.project_id = p.id
      WHERE p.slug = $1
      GROUP BY p.id
    `, [slug]);

        if (!rows.length) {
            return res.status(404).json({ message: 'Project not found' });
        }

        res.json(rows[0]);
    } catch (err) {
        next(err);
    }
});

export default router;
