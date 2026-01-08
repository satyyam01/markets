const orders = new Map(); // orderId -> order object

module.exports = orders;
const ORDER_STATUS = {
    NEW: "NEW",
    PLACED: "PLACED",
    EXECUTED: "EXECUTED",
    CANCELLED: "CANCELLED"
  };
  
  const ORDER_SIDE = {
    BUY: "BUY",
    SELL: "SELL"
  };
  
  const ORDER_TYPE = {
    MARKET: "MARKET",
    LIMIT: "LIMIT"
  };
  
  module.exports = {
    ORDER_STATUS,
    ORDER_SIDE,
    ORDER_TYPE
  };
  