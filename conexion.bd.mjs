import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

// Consigna 3 - Conexión a la base de datos PostgreSQL
const pool = new Pool({
    host: process.env.BD_HOST,
    user: process.env.BD_USER,
    password: process.env.BD_PASS,
    database: process.env.BD_BD,
    port: process.env.BD_PORT || 5432,
});

export default pool;
