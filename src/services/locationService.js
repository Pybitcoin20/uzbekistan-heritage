const { pool } = require("../config/db");

// SQL query constants for better maintainability
const QUERIES = {
  getAll: `
    SELECT id, name, description, city, region, category, rating, ST_AsText(location) as location 
    FROM locations 
    ORDER BY rating DESC
  `,
  getById: `
    SELECT id, name, description, city, region, category, rating, ST_AsText(location) as location 
    FROM locations 
    WHERE id = $1
  `,
  getNearby: `
    SELECT id, name, description, city, region, category, rating,
           ST_AsText(location) as location,
           ST_Distance(location, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography) as distance
    FROM locations
    WHERE ST_DWithin(location, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography, $3)
    ORDER BY rating DESC, distance ASC
  `
};

// Default values
const DEFAULT_RADIUS_METERS = 1000;

/**
 * Get all locations ordered by rating
 * @returns {Promise<Array>} List of locations
 */
async function getAll() {
  const result = await pool.query(QUERIES.getAll);
  return result.rows;
}

/**
 * Get a location by ID
 * @param {string} id - Location UUID
 * @returns {Promise<Object>} Location details
 * @throws {Error} 404 if location not found
 */
async function getById(id) {
  const result = await pool.query(QUERIES.getById, [id]);
  
  if (result.rows.length === 0) {
    const error = new Error("Location not found");
    error.status = 404;
    throw error;
  }
  
  return result.rows[0];
}

/**
 * Get locations near a coordinate
 * @param {Object} params - Query parameters
 * @param {number} params.lat - Latitude
 * @param {number} params.lng - Longitude
 * @param {number} [params.radiusMeters=1000] - Search radius in meters
 * @returns {Promise<Array>} List of nearby locations with distance
 */
async function getNearby({ lat, lng, radiusMeters = DEFAULT_RADIUS_METERS }) {
  const result = await pool.query(QUERIES.getNearby, [lng, lat, radiusMeters]);
  return result.rows;
}

module.exports = { getAll, getById, getNearby };
