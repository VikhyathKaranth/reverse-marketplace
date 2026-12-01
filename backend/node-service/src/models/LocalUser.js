import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userId: { type: Number, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordSalt: { type: String, required: true, select: false },
    passwordHash: { type: String, required: true, select: false }
}, { timestamps: true });

const sequenceSchema = new mongoose.Schema({
    _id: String,
    value: { type: Number, default: 0 }
});

export const LocalUser = mongoose.model("LocalUser", userSchema);
export const Sequence = mongoose.model("Sequence", sequenceSchema);
