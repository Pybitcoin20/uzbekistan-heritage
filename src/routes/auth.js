const express = require("express");
const { body, validationResult } = require("express-validator");
const { registerHandler, loginHandler } = require("../controllers/authController");

const router = express.Router();

// Validation middleware
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
}

// Registration validation rules
const registerValidation = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

// Login validation rules
const loginValidation = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required")
];

// Routes
router.post("/register", registerValidation, validate, registerHandler);
router.post("/login", loginValidation, validate, loginHandler);

module.exports = router;
