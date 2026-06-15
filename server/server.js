require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorMiddleware");

// Route imports
const authRoutes = require("./routes/authRoutes");

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok", message: "Success" });
});

// Mount routes
app.use("/api/auth", authRoutes);

// Global error handler (must be LAST app.use)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🔥Backend is running successfully on port ${PORT}⚡🎉`);
});
