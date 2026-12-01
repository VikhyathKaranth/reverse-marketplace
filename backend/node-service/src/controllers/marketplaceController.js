import { Types } from "mongoose";
import {
    ExchangeProposal,
    MarketplaceListing,
    MarketplaceProfile
} from "../models/Marketplace.js";

const currentUserId = (req) => req.user.id;

const isValidId = (id) => Types.ObjectId.isValid(id);

export async function listOffers(req, res) {
    const listings = await MarketplaceListing.find({ listingKind: "OFFER" }).sort({ createdAt: -1 });
    res.json(listings);
}

export async function createOffer(req, res) {
    const listing = await MarketplaceListing.create({
        ...req.body,
        listingKind: "OFFER",
        ownerId: currentUserId(req)
    });
    res.status(201).json(listing);
}

export async function getOffer(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid listing id" });
    const listing = await MarketplaceListing.findOne({ _id: req.params.id, listingKind: "OFFER" });
    if (!listing) return res.status(404).json({ message: "Listing not found" });
    res.json(listing);
}

export async function listNeeds(req, res) {
    const needs = await MarketplaceListing.find({ listingKind: "NEED" }).sort({ createdAt: -1 });
    res.json(needs);
}

export async function createNeed(req, res) {
    const need = await MarketplaceListing.create({
        ...req.body,
        listingKind: "NEED",
        ownerId: currentUserId(req)
    });
    res.status(201).json(need);
}

export async function listMyOffers(req, res) {
    const listings = await MarketplaceListing.find({ listingKind: "OFFER", ownerId: currentUserId(req) }).sort({ createdAt: -1 });
    res.json(listings);
}

export async function listMyNeeds(req, res) {
    const needs = await MarketplaceListing.find({ listingKind: "NEED", ownerId: currentUserId(req) }).sort({ createdAt: -1 });
    res.json(needs);
}

export async function getNeed(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid requirement id" });
    const need = await MarketplaceListing.findOne({ _id: req.params.id, listingKind: "NEED" });
    if (!need) return res.status(404).json({ message: "Requirement not found" });
    res.json(need);
}

export async function updateMarketplaceListing(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid listing id" });
    const allowed = ["title", "description", "listingType", "category", "condition", "estimatedValue", "pricingType", "location", "imageUrl"];
    const update = Object.fromEntries(allowed.filter((field) => req.body[field] !== undefined).map((field) => [field, req.body[field]]));
    const listing = await MarketplaceListing.findOneAndUpdate(
        { _id: req.params.id, ownerId: currentUserId(req), listingKind: "OFFER" },
        { $set: update },
        { new: true, runValidators: true }
    );
    if (!listing) return res.status(404).json({ message: "Your listing was not found" });
    res.json(listing);
}

export async function deleteMarketplaceListing(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid listing id" });
    const listing = await MarketplaceListing.findOneAndDelete({
        _id: req.params.id,
        ownerId: currentUserId(req),
        listingKind: "OFFER"
    });
    if (!listing) return res.status(404).json({ message: "Your listing was not found" });
    res.status(204).end();
}

export async function updateRequirement(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid requirement id" });
    const allowed = ["title", "description", "listingType", "category", "estimatedValue", "location"];
    const update = Object.fromEntries(allowed.filter((field) => req.body[field] !== undefined).map((field) => [field, req.body[field]]));
    const need = await MarketplaceListing.findOneAndUpdate(
        { _id: req.params.id, ownerId: currentUserId(req), listingKind: "NEED" },
        { $set: update },
        { new: true, runValidators: true }
    );
    if (!need) return res.status(404).json({ message: "Your requirement was not found" });
    res.json(need);
}

export async function deleteRequirement(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid requirement id" });
    const need = await MarketplaceListing.findOneAndDelete({
        _id: req.params.id,
        ownerId: currentUserId(req),
        listingKind: "NEED"
    });
    if (!need) return res.status(404).json({ message: "Your requirement was not found" });
    res.status(204).end();
}

export async function getMatches(req, res) {
    const userId = currentUserId(req);
    const [offers, needs, profiles] = await Promise.all([
        MarketplaceListing.find({ listingKind: "OFFER" }).lean(),
        MarketplaceListing.find({ listingKind: "NEED" }).lean(),
        MarketplaceProfile.find().select("userId name").lean()
    ]);
    const profileNames = new Map(profiles.map((profile) => [profile.userId, profile.name]));
    const matches = [];

    for (const offer of offers) {
        for (const need of needs) {
            if (offer.ownerId === need.ownerId || (offer.ownerId !== userId && need.ownerId !== userId)) continue;
            const searchableOffer = `${offer.title} ${offer.category} ${offer.description}`.toLowerCase();
            const words = `${need.title} ${need.category} ${need.description}`.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2);
            const hits = words.filter((word) => searchableOffer.includes(word)).length;
            const categoryScore = offer.category.toLowerCase() === need.category.toLowerCase() ? 35 : 0;
            const compatibility = Math.min(100, Math.round((words.length ? hits / words.length * 65 : 0) + categoryScore));
            if (compatibility < 20) continue;

            const otherUserId = offer.ownerId === userId ? need.ownerId : offer.ownerId;
            matches.push({
                id: `${offer._id}:${need._id}`,
                userId: otherUserId,
                userName: profileNames.get(otherUserId) || `Member ${otherUserId}`,
                offeredListing: offer.title,
                requestedListing: need.title,
                offerListingId: offer._id.toString(),
                requirementListingId: need._id.toString(),
                receiverId: otherUserId,
                matchType: "ONE_WAY",
                compatibility
            });
        }
    }

    res.json(matches.sort((left, right) => right.compatibility - left.compatibility));
}

export async function createProposal(req, res) {
    const receiverId = Number(req.body.receiverId);
    if (!Number.isSafeInteger(receiverId) || receiverId <= 0 || receiverId === currentUserId(req)) {
        return res.status(400).json({ message: "A valid recipient is required" });
    }
    const proposal = await ExchangeProposal.create({
        ...req.body,
        senderId: currentUserId(req),
        receiverId,
        status: "PENDING"
    });
    res.status(201).json(proposal);
}

export async function listProposals(req, res) {
    const userId = currentUserId(req);
    const direction = req.query.direction === "incoming" ? { receiverId: userId } : { senderId: userId };
    const proposals = await ExchangeProposal.find(direction).sort({ createdAt: -1 });
    res.json(proposals);
}

export async function deleteProposal(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid proposal id" });
    const proposal = await ExchangeProposal.findOneAndDelete({
        _id: req.params.id,
        $or: [{ senderId: currentUserId(req) }, { receiverId: currentUserId(req) }]
    });
    if (!proposal) return res.status(404).json({ message: "Proposal not found" });
    res.status(204).end();
}

export async function updateProposalStatus(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid proposal id" });
    const status = String(req.body.status || "").toUpperCase();
    if (!["ACCEPTED", "REJECTED", "CANCELLED", "COMPLETED"].includes(status)) {
        return res.status(400).json({ message: "Unsupported proposal status" });
    }
    const proposal = await ExchangeProposal.findOneAndUpdate(
        { _id: req.params.id, receiverId: currentUserId(req), status: "PENDING" },
        { status },
        { new: true, runValidators: true }
    );
    if (!proposal) return res.status(404).json({ message: "Pending proposal not found" });
    res.json(proposal);
}

export async function counterProposal(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid proposal id" });
    const original = await ExchangeProposal.findOne({
        _id: req.params.id,
        receiverId: currentUserId(req),
        status: "PENDING"
    });
    if (!original) return res.status(404).json({ message: "Pending proposal not found" });

    original.status = "COUNTER_OFFERED";
    await original.save();
    const counter = await ExchangeProposal.create({
        senderId: original.receiverId,
        receiverId: original.senderId,
        offeredListingId: req.body.offeredListingId ?? original.requestedListingId,
        requestedListingId: req.body.requestedListingId ?? original.offeredListingId,
        cashAmount: req.body.cashAmount ?? original.cashAmount,
        message: req.body.message || "Counter proposal",
        status: "PENDING"
    });
    res.status(201).json(counter);
}

export async function getProfile(req, res) {
    const profile = await MarketplaceProfile.findOneAndUpdate(
        { userId: currentUserId(req) },
        { $setOnInsert: { userId: currentUserId(req) } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    res.json(profile);
}

export async function getProfileById(req, res) {
    const userId = Number(req.params.userId);
    if (!Number.isSafeInteger(userId) || userId <= 0) return res.status(400).json({ message: "Invalid user id" });
    const profile = await MarketplaceProfile.findOne({ userId });
    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json(profile);
}

export async function updateProfile(req, res) {
    const fields = ["name", "email", "location", "bio", "skills"];
    const update = Object.fromEntries(fields.filter((field) => req.body[field] !== undefined).map((field) => [field, req.body[field]]));
    const profile = await MarketplaceProfile.findOneAndUpdate(
        { userId: currentUserId(req) },
        { $set: update, $setOnInsert: { userId: currentUserId(req) } },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json(profile);
}
