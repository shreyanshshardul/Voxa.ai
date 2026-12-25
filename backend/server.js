
import OpenAI from "openai";
import "dotenv/config";
import useRoute from "./routes/chat.route.js";
import mongoose from "mongoose";
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

// CORS Configuration
const corsOptions = {
    origin: "https://voxa-ai-brown.vercel.app",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use("/api/v1", useRoute);

(async () => {
    try {
        if (!process.env.DB_CONNECTION) {
            console.log("DB_CONNECTION environment variable not found!");
            process.exit(1);
        }

        await mongoose.connect(process.env.DB_CONNECTION);
        console.log("DB Connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (err) {
        console.log("Failed to start the server");
        console.log(err);
        process.exit(1);
    }
})();
