import express from 'express';
import { pool } from '../db/pool.js';

const router = express.Router();

// GET /api/profile
// Returns the first profile from the database as a JSON object.
router.get('/', async (_, res, next) => {
    try {
        const { rows } = await pool.query(
            'SELECT * FROM profile LIMIT 1'
        );
        res.json(rows[0]);
    } catch (err) {
        next(err);
    }
});

export default router;
