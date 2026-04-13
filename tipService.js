const { pool } = require("../config/db");

async function list() {
  const result = await pool.query(
    "SELECT id, title, body, category FROM cultural_tips ORDER BY created_at DESC"
  );
  return result.rows;
}

module.exports = { list };
