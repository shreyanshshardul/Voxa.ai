
import "dotenv/config";
import useRoute from "./routes/chat.route.js";
import mongoose from "mongoose";
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

// CORS - allow your Vercel frontend
app.use(cors({
    origin: [
        "https://voxa-ai-brown.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

// Log every incoming request
app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.url);
    console.log("ORIGIN:", req.headers.origin);
    next();
});

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({ status: "Backend is running" });
});

// API routes
app.use("/api/v1", useRoute);

(async () => {
    try {
        if (!process.env.DB_CONNECTION) {
            throw new Error("DB_CONNECTION not found");
        }

        await mongoose.connect(process.env.DB_CONNECTION);
        console.log("DB Connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (err) {
        console.log("Failed to start server:", err);
        process.exit(1);
    }
})();
