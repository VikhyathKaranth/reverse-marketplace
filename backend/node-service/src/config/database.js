import pg from "pg";

const { Pool } = pg;
let databasePool;

function getPool() {
    if (!databasePool) {
        const configuredUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;
        if (!configuredUrl) throw new Error("Set DATABASE_URL to a PostgreSQL connection string.");
        const connectionUrl = new URL(configuredUrl);
        const sslMode = connectionUrl.searchParams.get("sslmode");
        if (["prefer", "require", "verify-ca"].includes(sslMode)) {
            connectionUrl.searchParams.set("sslmode", "verify-full");
        }
        databasePool = new Pool({
            connectionString: connectionUrl.toString(),
            max: 1,
            idleTimeoutMillis: 10000,
            connectionTimeoutMillis: 10000
        });
    }
    return databasePool;
}

export const pool = {
    query: (...args) => getPool().query(...args),
    end: () => databasePool?.end()
};

let schemaReady;

export function ensureDatabase() {
    if (!schemaReady) {
        schemaReady = (async () => {
            await pool.query(`
                CREATE TABLE IF NOT EXISTS users (
                    id BIGSERIAL PRIMARY KEY,
                    name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE,
                    password_salt TEXT NOT NULL,
                    password_hash TEXT NOT NULL,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                CREATE TABLE IF NOT EXISTS marketplace_profiles (
                    user_id BIGINT PRIMARY KEY,
                    name TEXT NOT NULL DEFAULT 'Local Member',
                    email TEXT NOT NULL DEFAULT '',
                    location TEXT NOT NULL DEFAULT '',
                    bio TEXT NOT NULL DEFAULT '',
                    skills TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
                    rating NUMERIC(3, 2) NOT NULL DEFAULT 0,
                    completed_exchanges INTEGER NOT NULL DEFAULT 0,
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                CREATE TABLE IF NOT EXISTS marketplace_listings (
                    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                    owner_id BIGINT NOT NULL,
                    listing_kind TEXT NOT NULL CHECK (listing_kind IN ('OFFER', 'NEED')),
                    title TEXT NOT NULL,
                    description TEXT NOT NULL,
                    listing_type TEXT NOT NULL CHECK (listing_type IN ('ITEM', 'SKILL', 'SERVICE')),
                    category TEXT NOT NULL,
                    condition TEXT NOT NULL DEFAULT '',
                    estimated_value NUMERIC(12, 2),
                    pricing_type TEXT NOT NULL DEFAULT 'NEGOTIABLE' CHECK (pricing_type IN ('FIXED', 'NEGOTIABLE', 'BARTER', 'FREE')),
                    location TEXT NOT NULL,
                    image_url TEXT NOT NULL DEFAULT '',
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                CREATE INDEX IF NOT EXISTS marketplace_listings_kind_created_idx ON marketplace_listings (listing_kind, created_at DESC);
                CREATE INDEX IF NOT EXISTS marketplace_listings_owner_idx ON marketplace_listings (owner_id, listing_kind);
                CREATE TABLE IF NOT EXISTS exchange_proposals (
                    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                    sender_id BIGINT NOT NULL,
                    receiver_id BIGINT NOT NULL,
                    offered_listing_id UUID,
                    requested_listing_id UUID,
                    cash_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
                    message TEXT NOT NULL DEFAULT '',
                    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'ACCEPTED', 'REJECTED', 'COUNTER_OFFERED', 'COMPLETED', 'CANCELLED')),
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                CREATE INDEX IF NOT EXISTS exchange_proposals_sender_idx ON exchange_proposals (sender_id, created_at DESC);
                CREATE INDEX IF NOT EXISTS exchange_proposals_receiver_idx ON exchange_proposals (receiver_id, created_at DESC);
                CREATE TABLE IF NOT EXISTS notifications (
                    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                    user_id BIGINT NOT NULL,
                    title TEXT NOT NULL,
                    message TEXT NOT NULL,
                    type TEXT NOT NULL,
                    exchange_id TEXT,
                    is_read BOOLEAN NOT NULL DEFAULT FALSE,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                CREATE INDEX IF NOT EXISTS notifications_user_idx ON notifications (user_id, created_at DESC);
                CREATE TABLE IF NOT EXISTS chat_messages (
                    id BIGSERIAL PRIMARY KEY,
                    exchange_id TEXT NOT NULL,
                    sender_id BIGINT NOT NULL,
                    message TEXT NOT NULL,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
                CREATE INDEX IF NOT EXISTS chat_messages_exchange_idx ON chat_messages (exchange_id, created_at);
            `);
        })().catch((error) => {
            schemaReady = undefined;
            throw error;
        });
    }
    return schemaReady;
}
