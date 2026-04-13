const { pool } = require("../config/db");

function parseRange(range) {
  const [start, end] = range.split("-");
  return { start, end };
}

function inRange(time, range) {
  if (!time) return 0.5;
  const { start, end } = parseRange(range);
  return time >= start && time <= end ? 1 : 0.2;
}

function scorePlov(item, time, region) {
  const ratingScore = Number(item.rating) / 5;
  const timeScore = inRange(time, item.best_time);
  const regionScore = region && region.toLowerCase() === item.region.toLowerCase() ? 1 : 0.4;
  return ratingScore * 0.7 + timeScore * 0.2 + regionScore * 0.1;
}

async function list({ region, time }) {
  const result = await pool.query(
    `SELECT id, name, region, rating, best_time, avg_wait_mins, ST_AsText(location) as location
     FROM plov_radar
     ORDER BY rating DESC`
  );
  const scored = result.rows.map((row) => ({
    ...row,
    score: scorePlov(row, time, region)
  }));
  return scored.sort((a, b) => b.score - a.score);
}

module.exports = { list };
