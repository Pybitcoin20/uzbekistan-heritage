const express = require("express");
const { listHandler } = require("../controllers/plovController");

const router = express.Router();

router.get("/", listHandler);

module.exports = router;
