
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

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
