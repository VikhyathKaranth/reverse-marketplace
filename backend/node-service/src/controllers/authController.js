import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import jwt from "jsonwebtoken";
import { LocalUser, Sequence } from "../models/LocalUser.js";
import { MarketplaceProfile } from "../models/Marketplace.js";

const scrypt = promisify(scryptCallback);
const jwtSecret = () => process.env.JWT_SECRET || "local-development-only-change-before-hosting";

async function passwordHash(password, salt) {
    return (await scrypt(password, salt, 64)).toString("hex");
}

function authResponse(user) {
    const token = jwt.sign({ id: user.userId, sub: user.userId }, jwtSecret(), { expiresIn: "7d" });
    return { token, userId: user.userId, name: user.name, email: user.email };
}

export async function register(req, res) {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
        return res.status(400).json({ message: "Enter a name, valid email, and password with at least 8 characters." });
    }
    if (await LocalUser.exists({ email })) return res.status(409).json({ message: "An account with this email already exists." });

    await Sequence.updateOne({ _id: "local-user" }, { $setOnInsert: { value: 1 } }, { upsert: true });
    const sequence = await Sequence.findOneAndUpdate(
        { _id: "local-user" },
        { $inc: { value: 1 } },
        { new: true }
    );
    const passwordSalt = randomBytes(16).toString("hex");
    const user = await LocalUser.create({ userId: sequence.value, name, email, passwordSalt, passwordHash: await passwordHash(password, passwordSalt) });
    await MarketplaceProfile.findOneAndUpdate(
        { userId: user.userId },
        { $setOnInsert: { userId: user.userId, name: user.name, email: user.email } },
        { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(authResponse(user));
}

export async function login(req, res) {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const user = await LocalUser.findOne({ email }).select("+passwordSalt +passwordHash");
    if (!user || !password) return res.status(401).json({ message: "Email or password is incorrect." });

    const expected = Buffer.from(user.passwordHash, "hex");
    const actual = Buffer.from(await passwordHash(password, user.passwordSalt), "hex");
    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
        return res.status(401).json({ message: "Email or password is incorrect." });
    }
    res.json(authResponse(user));
}
