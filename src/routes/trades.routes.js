const express = require("express");
const router = express.Router();
const { getTrades } = require("../controllers/trades.controller");

router.get("/", getTrades);

module.exports = router;
