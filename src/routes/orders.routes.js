const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getOrderById
} = require("../controllers/orders.controller");

router.post("/", placeOrder);
router.get("/:orderId", getOrderById);

module.exports = router;
