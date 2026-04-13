const { pool } = require("../config/db");

async function create({ userId, locationId, bookingDate, guests }) {
  const result = await pool.query(
    `INSERT INTO bookings (user_id, location_id, booking_date, guests)
     VALUES ($1, $2, $3, $4)
     RETURNING id, booking_date, guests, status`,
    [userId, locationId, bookingDate, guests]
  );
  return result.rows[0];
}

module.exports = { create };
