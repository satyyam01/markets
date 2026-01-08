const express = require("express");
const router = express.Router();

const { getAllInstruments } = require("../controllers/instruments.controller");

router.get("/", getAllInstruments);

module.exports = router;
