import express from "express";
import cors from "cors";
import pool from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";
import "dotenv/config";

const app = express();

//CORS configuration
app.use (cors ({
    origin:process.env.FRONTEND_URL ||
    "http://localhost:5173"
}));


// JSON Middleware
app.use(express.json());

// API Routes
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/auth",authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Students Management API");
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        message: "API endpoint not found"
    });
});

// Error Handler 
app.use(errorHandler);

// Server Port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});