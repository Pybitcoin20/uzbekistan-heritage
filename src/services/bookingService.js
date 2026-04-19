const { pool } = require("../config/db");

// SQL query constants
const QUERIES = {
  create: `
    INSERT INTO bookings (user_id, location_id, booking_date, guests)
    VALUES ($1, $2, $3, $4)
    RETURNING id, booking_date, guests, status
  `
};

/**
 * Create a new booking
 * @param {Object} params - Booking parameters
 * @param {string} params.userId - User ID
 * @param {string} params.locationId - Location ID
 * @param {string} params.bookingDate - Booking date (ISO 8601)
 * @param {number} params.guests - Number of guests
 * @returns {Promise<Object>} Created booking details
 */
async function create({ userId, locationId, bookingDate, guests }) {
  const result = await pool.query(QUERIES.create, [userId, locationId, bookingDate, guests]);
  return result.rows[0];
}

module.exports = { create };
