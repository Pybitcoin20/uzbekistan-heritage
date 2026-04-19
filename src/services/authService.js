const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");

// Constants
const PASSWORD_SALT_ROUNDS = 10;
const TOKEN_EXPIRATION = "7d";

/**
 * Register a new user
 * @param {Object} params - Registration parameters
 * @param {string} params.name - User's name
 * @param {string} params.email - User's email
 * @param {string} params.password - User's password
 * @returns {Promise<{user: Object, token: string}>}
 */
async function register({ name, email, password }) {
  // Check if email already exists
  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rows.length > 0) {
    const error = new Error("Email already in use");
    error.status = 409;
    throw error;
  }

  // Hash password and create user
  const passwordHash = await bcrypt.hash(password, PASSWORD_SALT_ROUNDS);
  const result = await pool.query(
    "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email",
    [name, email, passwordHash]
  );
  const user = result.rows[0];

  // Generate JWT token
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: TOKEN_EXPIRATION
  });

  return { user, token };
}

/**
 * Login an existing user
 * @param {Object} params - Login parameters
 * @param {string} params.email - User's email
 * @param {string} params.password - User's password
 * @returns {Promise<{user: Object, token: string}>}
 */
async function login({ email, password }) {
  // Find user by email
  const result = await pool.query(
    "SELECT id, name, email, password_hash FROM users WHERE email = $1",
    [email]
  );

  if (result.rows.length === 0) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  const user = result.rows[0];

  // Verify password
  const matches = await bcrypt.compare(password, user.password_hash);
  if (!matches) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  // Generate JWT token
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: TOKEN_EXPIRATION
  });

  return { user: { id: user.id, name: user.name, email: user.email }, token };
}

module.exports = { register, login };
