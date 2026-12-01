import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { ensureDatabase } from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import marketplaceRoutes from "./routes/marketplaceRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

dotenv.config();

const app = express();
app.use(cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-user-id"]
}));
app.use(express.json({ limit: "1mb" }));

app.use("/api", async (_req, _res, next) => {
    try {
        await ensureDatabase();
        next();
    } catch (error) {
        next(error);
    }
});

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "reverse-marketplace-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/marketplace", marketplaceRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/chats", chatRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "API endpoint not found" });
});

app.use((error, _req, res, _next) => {
    console.error("API request failed:", error.message);
    res.status(500).json({ message: "The API request failed. Check database and server configuration." });
});

if (process.env.VERCEL !== "1") {
    const port = Number(process.env.PORT || 5001);
    app.listen(port, () => console.log(`Reverse Marketplace API listening on port ${port}`));
}

export default app;
