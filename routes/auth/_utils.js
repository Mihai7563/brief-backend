import jwt from 'jsonwebtoken';
import pool from '../../db.js';

export function getUserDataFromToken(req) {
    const authHeader = req.headers.authorization;

    if (typeof authHeader !== 'string') {
        return null;
    }

    const [scheme, token] = authHeader.split(' ');
    if (scheme !== 'Bearer' || !token) {
        return null;
    }

    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    }
    catch (error) {
        console.error('Error verifying JWT token:', error);
        return null;
    }
}


export function createJWTToken(userId, email, role) {
    return jwt.sign(
        { id: userId, email, role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
}


export async function findRoleIdByName(roleName) {
    const role = await findRoleByName(roleName);
    return role.id;
}


export async function findRoleByName(roleName) {
    const [rows] = await pool.query(`SELECT * FROM roles WHERE name = ?`, [roleName]);
    if (rows.length) {
        return mapRoleRow(rows[0]);
    } else {
        throw new Error(`Role ${roleName} not found`);
    }
}


export async function findRoleById(roleId) {
    const [rows] = await pool.query(`SELECT * FROM roles WHERE id = ?`, [roleId]);
    if (rows.length) {
        return mapRoleRow(rows[0]);
    } else {
        throw new Error(`Role with ID ${roleId} not found`);
    }
}


export function mapRoleRow(roleRow) {
    return {
        id: roleRow.id,
        name: roleRow.name
    };
}