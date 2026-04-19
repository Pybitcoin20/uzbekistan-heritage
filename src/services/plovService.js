const { pool } = require("../config/db");

// Constants for scoring algorithm
const SCORING_WEIGHTS = {
  rating: 0.7,
  time: 0.2,
  region: 0.1
};

/**
 * Parse a time range string (e.g., "10:00-14:00")
 * @param {string} range - Time range string
 * @returns {{start: string, end: string}}
 */
function parseRange(range) {
  const [start, end] = range.split("-");
  return { start, end };
}

/**
 * Check if a time is within a range
 * @param {string} time - Time to check
 * @param {string} range - Time range (e.g., "10:00-14:00")
 * @returns {number} Score (1 if in range, 0.2 if out of range, 0.5 if no time provided)
 */
function inRange(time, range) {
  if (!time) return 0.5;
  const { start, end } = parseRange(range);
  return time >= start && time <= end ? 1 : 0.2;
}

/**
 * Calculate plov score based on rating, time, and region
 * @param {Object} item - Plov location data
 * @param {string} time - Current time
 * @param {string} region - Region filter
 * @returns {number} Weighted score
 */
function scorePlov(item, time, region) {
  const ratingScore = Number(item.rating) / 5;
  const timeScore = inRange(time, item.best_time);
  const regionScore = region && region.toLowerCase() === item.region.toLowerCase() ? 1 : 0.4;
  
  return (
    ratingScore * SCORING_WEIGHTS.rating +
    timeScore * SCORING_WEIGHTS.time +
    regionScore * SCORING_WEIGHTS.region
  );
}

// SQL query constants
const QUERIES = {
  list: `
    SELECT id, name, region, rating, best_time, avg_wait_mins, ST_AsText(location) as location
    FROM plov_radar
    ORDER BY rating DESC
  `
};

/**
 * Get all plov locations with optional filtering and scoring
 * @param {Object} params - Query parameters
 * @param {string} [params.region] - Filter by region
 * @param {string} [params.time] - Filter by time
 * @returns {Promise<Array>} List of plov locations with scores
 */
async function list({ region, time }) {
  const result = await pool.query(QUERIES.list);
  
  const scored = result.rows.map((row) => ({
    ...row,
    score: scorePlov(row, time, region)
  }));
  
  return scored.sort((a, b) => b.score - a.score);
}

module.exports = { list };
