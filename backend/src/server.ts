
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./config/database";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (_req, res) => {
    res.json({
        status: "ok",
        message: "OVNI backend is running",
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`OVNI backend running on http://localhost:${PORT}`);
});

app.get("/api/db-health", async (_req, res) => {
    try {
        const result = await pool.query(
            "SELECT NOW() AS current_time, current_database() AS database"
        );

        res.json({
            status: "connected",
            database: result.rows[0].database,
            time: result.rows[0].current_time,
        });
    } catch (error) {
        console.error("Database connection failed:", error);

        res.status(500).json({
            status: "error",
            message: "Could not connect to the database",
        });
    }
});
