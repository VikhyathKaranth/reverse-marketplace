import { pool } from "../config/database.js";

const currentUserId = (req) => req.user.id;
const isValidId = (id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
const listingColumns = `id::text AS id, owner_id AS "ownerId", listing_kind AS "listingKind", title, description, listing_type AS "listingType", category, condition, estimated_value AS "estimatedValue", pricing_type AS "pricingType", location, image_url AS "imageUrl", created_at AS "createdAt"`;
const proposalColumns = `id::text AS id, sender_id AS "senderId", receiver_id AS "receiverId", offered_listing_id::text AS "offeredListingId", requested_listing_id::text AS "requestedListingId", cash_amount AS "cashAmount", message, status, created_at AS "createdAt"`;
const profileColumns = `user_id AS "userId", name, email, location, bio, skills, rating, completed_exchanges AS "completedExchanges"`;

const listingUpdateFields = {
    title: "title",
    description: "description",
    listingType: "listing_type",
    category: "category",
    condition: "condition",
    estimatedValue: "estimated_value",
    pricingType: "pricing_type",
    location: "location",
    imageUrl: "image_url"
};

async function updateListingRecord(req, res, kind, fields) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid listing id" });
    const update = Object.fromEntries(fields.filter((field) => req.body[field] !== undefined).map((field) => [field, req.body[field]]));
    const keys = Object.keys(update);
    if (!keys.length) {
        const tableKind = kind === "OFFER" ? "OFFER" : "NEED";
        const found = await pool.query(`SELECT ${listingColumns} FROM marketplace_listings WHERE id = $1 AND owner_id = $2 AND listing_kind = $3`, [req.params.id, currentUserId(req), tableKind]);
        if (!found.rows[0]) return res.status(404).json({ message: "Listing not found" });
        return res.json(found.rows[0]);
    }
    const sets = keys.map((field, index) => `${listingUpdateFields[field]} = $${index + 3}`);
    const values = [req.params.id, currentUserId(req), ...keys.map((field) => update[field])];
    const result = await pool.query(
        `UPDATE marketplace_listings SET ${sets.join(", ")}, updated_at = NOW()
         WHERE id = $1 AND owner_id = $2 AND listing_kind = '${kind}' RETURNING ${listingColumns}`,
        values
    );
    if (!result.rows[0]) return res.status(404).json({ message: "Listing not found" });
    res.json(result.rows[0]);
}

async function deleteListingRecord(req, res, kind) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid listing id" });
    const result = await pool.query(
        "DELETE FROM marketplace_listings WHERE id = $1 AND owner_id = $2 AND listing_kind = $3 RETURNING id",
        [req.params.id, currentUserId(req), kind]
    );
    if (!result.rows[0]) return res.status(404).json({ message: "Listing not found" });
    res.status(204).end();
}

export async function listOffers(_req, res) {
    const { rows } = await pool.query(`SELECT ${listingColumns} FROM marketplace_listings WHERE listing_kind = 'OFFER' ORDER BY created_at DESC`);
    res.json(rows);
}

export async function createOffer(req, res) {
    const { title, description, listingType, category, condition = "", estimatedValue = null, pricingType = "NEGOTIABLE", location, imageUrl = "" } = req.body;
    const { rows } = await pool.query(
        `INSERT INTO marketplace_listings (owner_id, listing_kind, title, description, listing_type, category, condition, estimated_value, pricing_type, location, image_url)
         VALUES ($1, 'OFFER', $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING ${listingColumns}`,
        [currentUserId(req), title, description, listingType, category, condition, estimatedValue, pricingType, location, imageUrl]
    );
    res.status(201).json(rows[0]);
}

export async function getOffer(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid listing id" });
    const { rows } = await pool.query(`SELECT ${listingColumns} FROM marketplace_listings WHERE id = $1 AND listing_kind = 'OFFER'`, [req.params.id]);
    if (!rows[0]) return res.status(404).json({ message: "Listing not found" });
    res.json(rows[0]);
}

export async function listNeeds(_req, res) {
    const { rows } = await pool.query(`SELECT ${listingColumns} FROM marketplace_listings WHERE listing_kind = 'NEED' ORDER BY created_at DESC`);
    res.json(rows);
}

export async function createNeed(req, res) {
    const { title, description, listingType, category, estimatedValue = null, location } = req.body;
    const { rows } = await pool.query(
        `INSERT INTO marketplace_listings (owner_id, listing_kind, title, description, listing_type, category, estimated_value, pricing_type, location)
         VALUES ($1, 'NEED', $2, $3, $4, $5, $6, 'BARTER', $7) RETURNING ${listingColumns}`,
        [currentUserId(req), title, description, listingType, category, estimatedValue, location]
    );
    res.status(201).json(rows[0]);
}

export async function listMyOffers(req, res) {
    const { rows } = await pool.query(`SELECT ${listingColumns} FROM marketplace_listings WHERE listing_kind = 'OFFER' AND owner_id = $1 ORDER BY created_at DESC`, [currentUserId(req)]);
    res.json(rows);
}

export async function listMyNeeds(req, res) {
    const { rows } = await pool.query(`SELECT ${listingColumns} FROM marketplace_listings WHERE listing_kind = 'NEED' AND owner_id = $1 ORDER BY created_at DESC`, [currentUserId(req)]);
    res.json(rows);
}

export async function getNeed(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid requirement id" });
    const { rows } = await pool.query(`SELECT ${listingColumns} FROM marketplace_listings WHERE id = $1 AND listing_kind = 'NEED'`, [req.params.id]);
    if (!rows[0]) return res.status(404).json({ message: "Requirement not found" });
    res.json(rows[0]);
}

export async function updateMarketplaceListing(req, res) {
    return updateListingRecord(req, res, "OFFER", Object.keys(listingUpdateFields));
}

export async function deleteMarketplaceListing(req, res) {
    return deleteListingRecord(req, res, "OFFER");
}

export async function updateRequirement(req, res) {
    return updateListingRecord(req, res, "NEED", ["title", "description", "listingType", "category", "estimatedValue", "location"]);
}

export async function deleteRequirement(req, res) {
    return deleteListingRecord(req, res, "NEED");
}

export async function getMatches(req, res) {
    const userId = currentUserId(req);
    const [offersResult, needsResult, profilesResult] = await Promise.all([
        pool.query("SELECT id, owner_id, title, category, description FROM marketplace_listings WHERE listing_kind = 'OFFER'"),
        pool.query("SELECT id, owner_id, title, category, description FROM marketplace_listings WHERE listing_kind = 'NEED'"),
        pool.query("SELECT user_id, name FROM marketplace_profiles")
    ]);
    const profileNames = new Map(profilesResult.rows.map((profile) => [Number(profile.user_id), profile.name]));
    const matches = [];

    for (const offer of offersResult.rows) {
        for (const need of needsResult.rows) {
            const offerOwnerId = Number(offer.owner_id);
            const needOwnerId = Number(need.owner_id);
            if (offerOwnerId === needOwnerId || (offerOwnerId !== userId && needOwnerId !== userId)) continue;
            const offeredText = `${offer.title} ${offer.category} ${offer.description}`.toLowerCase();
            const words = `${need.title} ${need.category} ${need.description}`.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2);
            const hits = words.filter((word) => offeredText.includes(word)).length;
            const categoryScore = offer.category.toLowerCase() === need.category.toLowerCase() ? 35 : 0;
            const compatibility = Math.min(100, Math.round((words.length ? hits / words.length * 65 : 0) + categoryScore));
            if (compatibility < 20) continue;
            const otherUserId = offerOwnerId === userId ? needOwnerId : offerOwnerId;
            matches.push({
                id: `${offer.id}:${need.id}`,
                userId: otherUserId,
                userName: profileNames.get(otherUserId) || `Member ${otherUserId}`,
                offeredListing: offer.title,
                requestedListing: need.title,
                offerListingId: offer.id,
                requirementListingId: need.id,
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
    const offeredId = req.body.offeredListingId || null;
    const requestedId = req.body.requestedListingId || null;
    if ((offeredId && !isValidId(offeredId)) || (requestedId && !isValidId(requestedId))) {
        return res.status(400).json({ message: "Invalid listing id" });
    }
    const { rows } = await pool.query(
        `INSERT INTO exchange_proposals (sender_id, receiver_id, offered_listing_id, requested_listing_id, cash_amount, message)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${proposalColumns}`,
        [currentUserId(req), receiverId, offeredId, requestedId, req.body.cashAmount || 0, req.body.message || ""]
    );
    res.status(201).json(rows[0]);
}

export async function listProposals(req, res) {
    const ownerColumn = req.query.direction === "incoming" ? "receiver_id" : "sender_id";
    const { rows } = await pool.query(`SELECT ${proposalColumns} FROM exchange_proposals WHERE ${ownerColumn} = $1 ORDER BY created_at DESC`, [currentUserId(req)]);
    res.json(rows);
}

export async function deleteProposal(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid proposal id" });
    const { rows } = await pool.query("DELETE FROM exchange_proposals WHERE id = $1 AND (sender_id = $2 OR receiver_id = $2) RETURNING id", [req.params.id, currentUserId(req)]);
    if (!rows[0]) return res.status(404).json({ message: "Proposal not found" });
    res.status(204).end();
}

export async function updateProposalStatus(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid proposal id" });
    const status = String(req.body.status || "").toUpperCase();
    if (!["ACCEPTED", "REJECTED", "CANCELLED", "COMPLETED"].includes(status)) {
        return res.status(400).json({ message: "Unsupported proposal status" });
    }
    const { rows } = await pool.query(
        `UPDATE exchange_proposals SET status = $1 WHERE id = $2 AND receiver_id = $3 AND status = 'PENDING' RETURNING ${proposalColumns}`,
        [status, req.params.id, currentUserId(req)]
    );
    if (!rows[0]) return res.status(404).json({ message: "Pending proposal not found" });
    res.json(rows[0]);
}

export async function counterProposal(req, res) {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid proposal id" });
    const found = await pool.query(
        `SELECT ${proposalColumns} FROM exchange_proposals WHERE id = $1 AND receiver_id = $2 AND status = 'PENDING'`,
        [req.params.id, currentUserId(req)]
    );
    const original = found.rows[0];
    if (!original) return res.status(404).json({ message: "Pending proposal not found" });
    const offeredId = req.body.offeredListingId ?? original.requestedListingId;
    const requestedId = req.body.requestedListingId ?? original.offeredListingId;
    if ((offeredId && !isValidId(offeredId)) || (requestedId && !isValidId(requestedId))) {
        return res.status(400).json({ message: "Invalid listing id" });
    }
    await pool.query("UPDATE exchange_proposals SET status = 'COUNTER_OFFERED' WHERE id = $1", [req.params.id]);
    const { rows } = await pool.query(
        `INSERT INTO exchange_proposals (sender_id, receiver_id, offered_listing_id, requested_listing_id, cash_amount, message)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${proposalColumns}`,
        [original.receiverId, original.senderId, offeredId, requestedId, req.body.cashAmount ?? original.cashAmount, req.body.message || "Counter proposal"]
    );
    res.status(201).json(rows[0]);
}

export async function getProfile(req, res) {
    const userId = currentUserId(req);
    const { rows } = await pool.query(
        `INSERT INTO marketplace_profiles (user_id) VALUES ($1)
         ON CONFLICT (user_id) DO UPDATE SET user_id = EXCLUDED.user_id
         RETURNING ${profileColumns}`,
        [userId]
    );
    res.json({ ...rows[0], userId: Number(rows[0].userId) });
}

export async function getProfileById(req, res) {
    const userId = Number(req.params.userId);
    if (!Number.isSafeInteger(userId) || userId <= 0) return res.status(400).json({ message: "Invalid user id" });
    const { rows } = await pool.query(`SELECT ${profileColumns} FROM marketplace_profiles WHERE user_id = $1`, [userId]);
    if (!rows[0]) return res.status(404).json({ message: "Profile not found" });
    res.json({ ...rows[0], userId: Number(rows[0].userId) });
}

export async function updateProfile(req, res) {
    const userId = currentUserId(req);
    const { name, email, location, bio, skills } = req.body;
    const { rows } = await pool.query(
        `INSERT INTO marketplace_profiles (user_id, name, email, location, bio, skills)
         VALUES ($1, COALESCE($2, 'Local Member'), COALESCE($3, ''), COALESCE($4, ''), COALESCE($5, ''), COALESCE($6, ARRAY[]::TEXT[]))
         ON CONFLICT (user_id) DO UPDATE SET
           name = COALESCE($2, marketplace_profiles.name),
           email = COALESCE($3, marketplace_profiles.email),
           location = COALESCE($4, marketplace_profiles.location),
           bio = COALESCE($5, marketplace_profiles.bio),
           skills = COALESCE($6, marketplace_profiles.skills),
           updated_at = NOW()
         RETURNING ${profileColumns}`,
        [userId, name ?? null, email ?? null, location ?? null, bio ?? null, skills ?? null]
    );
    res.json({ ...rows[0], userId: Number(rows[0].userId) });
}
