import { pool } from "../config/database.js";

const columns = `id::text AS id, user_id AS "userId", title, message, type, exchange_id AS "exchangeId", is_read AS "isRead", created_at AS "createdAt"`;

export async function createNotification({ userId, title, message, type, exchangeId }) {
    const { rows } = await pool.query(
        `INSERT INTO notifications (user_id, title, message, type, exchange_id)
         VALUES ($1, $2, $3, $4, $5) RETURNING ${columns}`,
        [Number(userId), title, message, type, exchangeId ?? null]
    );
    return rows[0];
}

export async function getNotificationsByUser(userId) {
    const { rows } = await pool.query(
        `SELECT ${columns} FROM notifications WHERE user_id = $1 ORDER BY created_at DESC`,
        [Number(userId)]
    );
    return rows;
}

export async function markNotificationAsRead(notificationId, userId) {
    const { rows } = await pool.query(
        `UPDATE notifications SET is_read = TRUE WHERE id = $1 AND user_id = $2 RETURNING ${columns}`,
        [notificationId, Number(userId)]
    );
    return rows[0] || null;
}

export async function markAllNotificationsAsRead(userId) {
    const result = await pool.query("UPDATE notifications SET is_read = TRUE WHERE user_id = $1 AND is_read = FALSE", [Number(userId)]);
    return result.rowCount;
}

export async function deleteNotification(notificationId, userId) {
    const result = await pool.query("DELETE FROM notifications WHERE id = $1 AND user_id = $2", [notificationId, Number(userId)]);
    return result.rowCount === 1;
}
