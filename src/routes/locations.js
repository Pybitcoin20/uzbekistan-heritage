const express = require("express");
const { query, param, validationResult } = require("express-validator");
const { getAllHandler, getByIdHandler, getNearbyHandler } = require("../controllers/locationController");

const router = express.Router();

// Validation middleware
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
}

// Validation rules
const nearbyValidation = [
  query("lat").isFloat().withMessage("Latitude must be a valid number"),
  query("lng").isFloat().withMessage("Longitude must be a valid number")
];

const idParamValidation = [
  param("id").isUUID().withMessage("Invalid location ID format")
];

// Routes
router.get("/", getAllHandler);
router.get("/nearby", nearbyValidation, validate, getNearbyHandler);
router.get("/:id", idParamValidation, validate, getByIdHandler);

module.exports = router;
