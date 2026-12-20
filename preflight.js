import pool from "./db.js";

function checkRequiredEnv(name, minLength = 0) {
    const value = process.env[name];
    if (value === undefined || value.length < minLength) {
        console.error(`✕ Environment variable ${name} is missing or too short`);
        throw new Error(`Environment variable ${name} is missing or too short`);
    }

    console.log(`✓ Environment variable ${name} OK`);
}


async function checkDatabase() {
    try {
        await pool.query('SELECT 1');
        console.log('✓ Database connection OK');
    }
    catch (error) {
        console.error('✕ Database connection failed:', error);
        throw new Error('Database connection failed');
    }        
}


function checkEnv() {
    checkRequiredEnv('DB_HOST', 4);
    checkRequiredEnv('DB_USER', 4);
    checkRequiredEnv('DB_PASSWORD', 32);
    checkRequiredEnv('DB_NAME', 4);
    checkRequiredEnv('JWT_SECRET', 32);
}


export default async function preflight() {
    checkEnv();             
    await checkDatabase(); 
    // whatever comes next slots in here
    console.log('All preflight checks passed');
}