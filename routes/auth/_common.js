import { getUserDataFromToken, findRoleById, createJWTToken } from './_utils.js';
import pool from '../../db.js';
import express from 'express';
import bcrypt from 'bcrypt';
import { loginDataValidator } from '../../middlewares/auth.js';

const router = express.Router();

router.get('/profile', async (req, res) => {
    const userData = getUserDataFromToken(req);
    if (!userData) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const [rows] = await pool.query('SELECT * FROM users WHERE id = ? LIMIT 1', [userData.id]);
    if (rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(rows[0]);
});


router.post('/login', loginDataValidator, async (req, res) => {
    try {
        const { email, password } = req.body;

        const [rows] = await pool.query(`SELECT * FROM users WHERE email = ?`, [email]);
        
        
        if (!rows.length) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        
        const user = rows[0];
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        
        
        const role = await findRoleById(user.role_id);
        const token = createJWTToken(user.id, user.email, role);
        res.json({ token });
    }
    catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;