const { pool } = require("../config/db");

// SQL query constants
const QUERIES = {
  listByLocation: `
    SELECT r.id, r.rating, r.comment, r.created_at, u.name as user_name
    FROM reviews r
    JOIN users u ON u.id = r.user_id
    WHERE r.location_id = $1
    ORDER BY r.created_at DESC
  `,
  create: `
    INSERT INTO reviews (user_id, location_id, rating, comment)
    VALUES ($1, $2, $3, $4)
    RETURNING id, rating, comment, created_at
  `
};

/**
 * Get all reviews for a location
 * @param {string} locationId - Location UUID
 * @returns {Promise<Array>} List of reviews with user info
 */
async function listByLocation(locationId) {
  const result = await pool.query(QUERIES.listByLocation, [locationId]);
  return result.rows;
}

/**
 * Create a new review
 * @param {Object} params - Review parameters
 * @param {string} params.userId - User ID
 * @param {string} params.locationId - Location ID
 * @param {number} params.rating - Rating (1-5)
 * @param {string} params.comment - Review comment
 * @returns {Promise<Object>} Created review details
 */
async function create({ userId, locationId, rating, comment }) {
  const result = await pool.query(QUERIES.create, [userId, locationId, rating, comment]);
  return result.rows[0];
}

module.exports = { listByLocation, create };
