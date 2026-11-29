import { createJWTToken, findRoleByName } from './_utils.js';
import pool from '../../db.js';
import express from 'express';
import bcrypt from 'bcrypt';
import config from '../../config.js';
import { creativeRegisterDataValidator, requireUniqueEmail } from '../../middlewares/auth.js';

const router = express.Router();

router.post(`/register`, creativeRegisterDataValidator, requireUniqueEmail, async (req, res) => {
    const role = await findRoleByName(config.creativeRoleName);

    const { email, password, password_confirm } = req.body;

    const hashedPassword = await bcrypt.hash(password, config.bcryptSaltRounds);

    const [rows] = await pool.query(`
        INSERT
            INTO users 
            (email, password, role_id)
        VALUES (?, ?, ?)`,
        [email, hashedPassword, role.id]);
    

    const token = createJWTToken(rows.insertId, email, role);
    res.status(201).json({ message: 'User registered successfully', token });
});

export default router;