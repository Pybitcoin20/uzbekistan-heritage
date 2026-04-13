const { pool } = require("../config/db");

async function getAll() {
  const result = await pool.query(
    "SELECT id, name, description, city, region, category, rating, ST_AsText(location) as location FROM locations ORDER BY rating DESC"
  );
  return result.rows;
}

async function getById(id) {
  const result = await pool.query(
    "SELECT id, name, description, city, region, category, rating, ST_AsText(location) as location FROM locations WHERE id = $1",
    [id]
  );
  if (result.rows.length === 0) {
    const error = new Error("Location not found");
    error.status = 404;
    throw error;
  }
  return result.rows[0];
}

async function getNearby({ lat, lng, radiusMeters = 1000 }) {
  const result = await pool.query(
    `SELECT id, name, description, city, region, category, rating,
            ST_AsText(location) as location,
            ST_Distance(location, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography) as distance
     FROM locations
     WHERE ST_DWithin(location, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography, $3)
     ORDER BY rating DESC, distance ASC`,
    [lng, lat, radiusMeters]
  );
  return result.rows;
}

module.exports = { getAll, getById, getNearby };
