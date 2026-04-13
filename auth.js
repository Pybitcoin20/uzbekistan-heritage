const express = require("express");
const { body, validationResult } = require("express-validator");
const { registerHandler, loginHandler } = require("../controllers/authController");

const router = express.Router();

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
}

router.post(
  "/register",
  [body("name").notEmpty(), body("email").isEmail(), body("password").isLength({ min: 6 })],
  validate,
  registerHandler
);

router.post("/login", [body("email").isEmail(), body("password").notEmpty()], validate, loginHandler);

module.exports = router;
