import { pool } from "../config/database.js";

const columns = `id, exchange_id AS "exchangeId", sender_id AS "senderId", message, created_at AS "createdAt"`;

export async function saveMessage({ exchangeId, senderId, message }) {
    const { rows } = await pool.query(
        `INSERT INTO chat_messages (exchange_id, sender_id, message) VALUES ($1, $2, $3) RETURNING ${columns}`,
        [String(exchangeId), Number(senderId), message]
    );
    return rows[0];
}

export async function getMessagesByExchange(exchangeId) {
    const { rows } = await pool.query(
        `SELECT ${columns} FROM chat_messages WHERE exchange_id = $1 ORDER BY created_at ASC`,
        [String(exchangeId)]
    );
    return rows;
}

export async function isExchangeParticipant(exchangeId, userId) {
    const { rows } = await pool.query(
        "SELECT 1 FROM exchange_proposals WHERE id::text = $1 AND (sender_id = $2 OR receiver_id = $2) LIMIT 1",
        [String(exchangeId), Number(userId)]
    );
    return rows.length > 0;
}

export async function getConversationsForUser(userId) {
    const { rows } = await pool.query(
        `SELECT proposal.id::text AS "exchangeId",
                partner.user_id AS "userId",
                COALESCE(partner.name, 'Marketplace member') AS "userName",
                latest.message AS "lastMessage",
                latest.created_at AS "updatedAt"
         FROM exchange_proposals proposal
         LEFT JOIN marketplace_profiles partner
           ON partner.user_id = CASE WHEN proposal.sender_id = $1 THEN proposal.receiver_id ELSE proposal.sender_id END
         LEFT JOIN LATERAL (
           SELECT message, created_at FROM chat_messages
           WHERE exchange_id = proposal.id::text ORDER BY created_at DESC LIMIT 1
         ) latest ON TRUE
         WHERE proposal.sender_id = $1 OR proposal.receiver_id = $1
         ORDER BY COALESCE(latest.created_at, proposal.created_at) DESC`,
        [Number(userId)]
    );
    return rows;
}
