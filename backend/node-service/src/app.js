import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { ensureDatabase } from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import marketplaceRoutes from "./routes/marketplaceRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const app = express();
app.use(cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-user-id"]
}));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "reverse-marketplace-api" }));

app.use("/api", async (_req, _res, next) => {
    try {
        await ensureDatabase();
        next();
    } catch (error) {
        next(error);
    }
});

app.get("/api/health/ready", (_req, res) => res.json({ status: "ready", database: "connected" }));
app.use("/api/auth", authRoutes);
app.use("/api/marketplace", marketplaceRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/chats", chatRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "API endpoint not found" });
});

app.use((error, _req, res, _next) => {
    console.error("API request failed:", error.message);
    if (error.message.includes("Set DATABASE_URL")) {
        return res.status(503).json({ message: "PostgreSQL is not configured. Set DATABASE_URL to your Neon connection string in the local Node service environment or Vercel project settings." });
    }
    if (error.code === "ECONNREFUSED" || error.code === "ENOTFOUND" || error.code === "ETIMEDOUT" || error.code === "ECONNRESET") {
        return res.status(503).json({ message: "Could not connect to PostgreSQL. Check that DATABASE_URL is correct and the database is reachable." });
    }
    res.status(500).json({ message: process.env.NODE_ENV === "production" ? "The API request failed. Check the Vercel function logs." : error.message });
});

if (process.env.VERCEL !== "1") {
    const port = Number(process.env.PORT || 5001);
    app.listen(port, () => console.log(`Reverse Marketplace API listening on port ${port}`));
}

export default app;
