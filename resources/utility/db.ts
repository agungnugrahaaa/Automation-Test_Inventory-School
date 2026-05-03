import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config()

const pool = new Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
})

export async function query<T=any>(text:string, params?: any[]): Promise<T[]> {
    const client = await pool.connect()

    try {
        const res = await client.query(text, params)
        return res.rows
    } finally {
        client.release()
    }
}

export async function closePool() {
    await pool.end()
}