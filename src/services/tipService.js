const { pool } = require("../config/db");

// SQL query constants
const QUERIES = {
  list: `
    SELECT id, title, body, category 
    FROM cultural_tips 
    ORDER BY created_at DESC
  `
};

/**
 * Get all cultural tips
 * @returns {Promise<Array>} List of cultural tips
 */
async function list() {
  const result = await pool.query(QUERIES.list);
  return result.rows;
}

module.exports = { list };
