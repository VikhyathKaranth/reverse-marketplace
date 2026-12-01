import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
    ownerId: { type: Number, required: true, index: true },
    listingKind: { type: String, enum: ["OFFER", "NEED"], required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    listingType: { type: String, enum: ["ITEM", "SKILL", "SERVICE"], required: true },
    category: { type: String, required: true, trim: true, index: true },
    condition: { type: String, default: "" },
    estimatedValue: { type: Number, default: null },
    pricingType: { type: String, enum: ["FIXED", "NEGOTIABLE", "BARTER", "FREE"], default: "NEGOTIABLE" },
    location: { type: String, required: true, trim: true },
    imageUrl: { type: String, default: "" }
}, { timestamps: true });

listingSchema.set("toJSON", {
    virtuals: true,
    transform(_document, result) {
        result.id = result._id.toString();
        delete result._id;
        delete result.__v;
        return result;
    }
});

const proposalSchema = new mongoose.Schema({
    senderId: { type: Number, required: true, index: true },
    receiverId: { type: Number, required: true, index: true },
    offeredListingId: { type: String, default: null },
    requestedListingId: { type: String, default: null },
    cashAmount: { type: Number, default: 0 },
    message: { type: String, default: "", trim: true },
    status: { type: String, enum: ["PENDING", "ACCEPTED", "REJECTED", "COUNTER_OFFERED", "COMPLETED", "CANCELLED"], default: "PENDING", index: true }
}, { timestamps: true });

proposalSchema.set("toJSON", {
    virtuals: true,
    transform(_document, result) {
        result.id = result._id.toString();
        delete result._id;
        delete result.__v;
        return result;
    }
});

const profileSchema = new mongoose.Schema({
    userId: { type: Number, required: true, unique: true },
    name: { type: String, default: "Local Member", trim: true },
    email: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    bio: { type: String, default: "", trim: true },
    skills: { type: [String], default: [] },
    rating: { type: Number, default: 0 },
    completedExchanges: { type: Number, default: 0 }
}, { timestamps: true });

export const MarketplaceListing = mongoose.model("MarketplaceListing", listingSchema);
export const ExchangeProposal = mongoose.model("ExchangeProposal", proposalSchema);
export const MarketplaceProfile = mongoose.model("MarketplaceProfile", profileSchema);
