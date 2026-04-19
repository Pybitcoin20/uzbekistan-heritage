const express = require("express");
const { body, param, validationResult } = require("express-validator");
const { listHandler, createHandler } = require("../controllers/reviewController");
const { authRequired } = require("../middleware/auth");

const router = express.Router({ mergeParams: true });

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
}

router.get("/:locationId", [param("locationId").isUUID()], validate, listHandler);

router.post(
  "/:locationId",
  authRequired,
  [param("locationId").isUUID(), body("rating").isFloat({ min: 1, max: 5 })],
  validate,
  createHandler
);

module.exports = router;
