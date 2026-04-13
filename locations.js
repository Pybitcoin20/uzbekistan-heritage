const express = require("express");
const { query, param, validationResult } = require("express-validator");
const { getAllHandler, getByIdHandler, getNearbyHandler } = require("../controllers/locationController");

const router = express.Router();

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
}

router.get("/", getAllHandler);

router.get(
  "/nearby",
  [query("lat").isFloat(), query("lng").isFloat()],
  validate,
  getNearbyHandler
);

router.get("/:id", [param("id").isUUID()], validate, getByIdHandler);

module.exports = router;
