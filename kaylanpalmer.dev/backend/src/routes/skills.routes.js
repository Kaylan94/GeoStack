import express from 'express';
import { pool } from '../db/pool.js';

const router = express.Router();

const GET_SKILLS_QUERY = `
  SELECT 
    c.name AS category,
    s.name,
    s.level,
    s.years_experience
  FROM skills s
  JOIN skill_categories c ON c.id = s.category_id
  ORDER BY c.display_order, s.level DESC
`;

// GET /skills
// Returns a list of skills with their category, name, level, and years of experience.
router.get('/', async (_, res, next) => {
    try {
        const { rows } = await pool.query(GET_SKILLS_QUERY);

        res.json(rows);
    } catch (err) {
        next(err);
    }
});

export default router;

// Note: The GET /skills endpoint is now defined in app.js to ensure it is properly registered with the Express app.