const { pool } = require("../config/db");

async function listByLocation(locationId) {
  const result = await pool.query(
    `SELECT r.id, r.rating, r.comment, r.created_at, u.name as user_name
     FROM reviews r
     JOIN users u ON u.id = r.user_id
     WHERE r.location_id = $1
     ORDER BY r.created_at DESC`,
    [locationId]
  );
  return result.rows;
}

async function create({ userId, locationId, rating, comment }) {
  const result = await pool.query(
    `INSERT INTO reviews (user_id, location_id, rating, comment)
     VALUES ($1, $2, $3, $4)
     RETURNING id, rating, comment, created_at`,
    [userId, locationId, rating, comment]
  );
  return result.rows[0];
}

module.exports = { listByLocation, create };
