
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "node:path";

// Load environment variables from backend/.env
dotenv.config({
    path: path.resolve(__dirname, "../../.env"),
});

export const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

pool.on("connect", () => {
    console.log("Connected to PostgreSQL");
});

pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL error:", error);
});
