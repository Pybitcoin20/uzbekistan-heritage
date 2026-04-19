const express = require("express");
const { body, validationResult } = require("express-validator");
const { createHandler } = require("../controllers/bookingController");
const { authRequired } = require("../middleware/auth");

const router = express.Router();

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
}

router.post(
  "/",
  authRequired,
  [body("locationId").isUUID(), body("bookingDate").isISO8601(), body("guests").isInt({ min: 1 })],
  validate,
  createHandler
);

module.exports = router;
