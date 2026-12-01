import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { Server } from "socket.io";
import { connectDatabase } from "./config/database.js";

import notificationRoutes from "./routes/notificationRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import marketplaceRoutes from "./routes/marketplaceRoutes.js";
import authRoutes from "./routes/authRoutes.js";

import { verifyAccessToken } from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-user-id"]
}));

app.use(express.json());

// Socket.IO setup
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

// Make Socket.IO available inside controllers
app.set("io", io);

// Socket authentication
io.use((socket, next) => {
    try {
        const token = socket.handshake.auth?.token;

        if (token) {
            const decoded = verifyAccessToken(token);
            const userId = Number(decoded.id ?? decoded.sub);

            if (!Number.isSafeInteger(userId) || userId <= 0) {
                return next(new Error("Invalid user identity"));
            }

            socket.user = { id: userId };
            return next();
        }

        // Development-only authentication
        if (process.env.NODE_ENV !== "production") {
            const userId = Number(socket.handshake.auth?.userId);

            if (Number.isSafeInteger(userId) && userId > 0) {
                socket.user = { id: userId };
                return next();
            }
        }

        next(new Error("Authentication required"));
    } catch (error) {
        next(new Error("Invalid or expired token"));
    }
});

// Socket connections
io.on("connection", (socket) => {
    console.log(`User ${socket.user.id} connected`);

    // Join personal notification room
    socket.join(`user_${socket.user.id}`);

    // Join a particular exchange chat room
    socket.on("chat:join", (exchangeId) => {
        const id = Number(exchangeId);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return;
        }

        socket.join(`exchange_${id}`);
    });

    socket.on("disconnect", () => {
        console.log(`User ${socket.user.id} disconnected`);
    });
});

// API routes
app.use("/api/notifications", notificationRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/marketplace", marketplaceRoutes);
app.use("/api/auth", authRoutes);

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SkillSwap Node.js service is running"
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// Start only after MongoDB is ready so API requests never use an uninitialized database.
const PORT = process.env.PORT || 5001;

connectDatabase()
    .then(() => {
        server.listen(PORT, () => {
            console.log(`SkillSwap Node service running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Could not connect to MongoDB:", error.message);
        process.exit(1);
    });

