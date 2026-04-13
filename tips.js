const express = require("express");
const { listHandler } = require("../controllers/tipController");

const router = express.Router();

router.get("/", listHandler);

module.exports = router;
