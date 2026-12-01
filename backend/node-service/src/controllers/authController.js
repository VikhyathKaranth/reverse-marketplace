import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import jwt from "jsonwebtoken";
import { pool } from "../config/database.js";

const scrypt = promisify(scryptCallback);

function jwtSecret() {
    if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
    if (process.env.NODE_ENV === "production") throw new Error("JWT_SECRET must be configured in Vercel environment variables.");
    return "local-development-only-change-before-hosting";
}

async function hashPassword(password, salt) {
    return (await scrypt(password, salt, 64)).toString("hex");
}

function authResponse(user) {
    return {
        token: jwt.sign({ id: Number(user.id), sub: Number(user.id) }, jwtSecret(), { expiresIn: "7d" }),
        userId: Number(user.id),
        name: user.name,
        email: user.email
    };
}

export async function register(req, res) {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
        return res.status(400).json({ message: "Enter a name, valid email, and password with at least 8 characters." });
    }

    const salt = randomBytes(16).toString("hex");
    try {
        const result = await pool.query(
            "INSERT INTO users (name, email, password_salt, password_hash) VALUES ($1, $2, $3, $4) RETURNING id, name, email",
            [name, email, salt, await hashPassword(password, salt)]
        );
        const user = result.rows[0];
        await pool.query(
            "INSERT INTO marketplace_profiles (user_id, name, email) VALUES ($1, $2, $3) ON CONFLICT (user_id) DO NOTHING",
            [user.id, user.name, user.email]
        );
        res.status(201).json(authResponse(user));
    } catch (error) {
        if (error.code === "23505") return res.status(409).json({ message: "An account with this email already exists." });
        throw error;
    }
}

export async function login(req, res) {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const result = await pool.query(
        "SELECT id, name, email, password_salt, password_hash FROM users WHERE email = $1",
        [email]
    );
    const user = result.rows[0];
    if (!user || !password) return res.status(401).json({ message: "Email or password is incorrect." });

    const expected = Buffer.from(user.password_hash, "hex");
    const actual = Buffer.from(await hashPassword(password, user.password_salt), "hex");
    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
        return res.status(401).json({ message: "Email or password is incorrect." });
    }
    res.json(authResponse(user));
}

export async function currentUser(req, res) {
    const { rows } = await pool.query(
        "SELECT id AS \"userId\", name, email FROM users WHERE id = $1",
        [req.user.id]
    );
    if (!rows[0]) return res.status(404).json({ message: "Account not found" });
    res.json(rows[0]);
}
