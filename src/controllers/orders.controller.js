const { randomUUID } = require("crypto");

const orders = require("../data/orders.data");
const instruments = require("../data/instruments.data");
const {
  ORDER_STATUS,
  ORDER_SIDE,
  ORDER_TYPE
} = require("../utils/constants");

const { executeOrder } = require("../services/orderExecution.service");


const placeOrder = (req, res) => {
    const { symbol, side, orderType, quantity, price } = req.body;
  
    // 1. Basic validations
    if (!symbol || !side || !orderType || !quantity) {
      return res.status(400).json({
        error: "Missing required fields"
      });
    }
  
    if (quantity <= 0) {
      return res.status(400).json({
        error: "Quantity must be greater than 0"
      });
    }
  
    if (orderType === ORDER_TYPE.LIMIT && (!price || price <= 0)) {
      return res.status(400).json({
        error: "Valid price is required for LIMIT orders"
      });
    }
  
    // 2. Instrument validation
    const instrument = instruments.find(i => i.symbol === symbol);
    if (!instrument) {
      return res.status(400).json({
        error: "Invalid trading symbol"
      });
    }
  
    // 3. Create order
    const orderId = randomUUID();

  
    const order = {
      orderId,
      symbol,
      side,
      orderType,
      quantity,
      price: orderType === ORDER_TYPE.LIMIT ? price : null,
      status: ORDER_STATUS.PLACED,
      createdAt: new Date()
    };
  
    // 4. Store order
    orders.set(orderId, order);

    executeOrder(order);
  
    return res.status(201).json(order);
  };
  

const getOrderById = (req, res) => {
  const { orderId } = req.params;

  if (!orders.has(orderId)) {
    return res.status(404).json({ error: "Order not found" });
  }

  return res.status(200).json(orders.get(orderId));
};

module.exports = {
  placeOrder,
  getOrderById
};
