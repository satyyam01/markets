const { randomUUID } = require("crypto");


const trades = require("../data/trades.data");
const portfolio = require("../data/portfolio.data");
const instruments = require("../data/instruments.data");
const {
  ORDER_STATUS,
  ORDER_TYPE,
  ORDER_SIDE
} = require("../utils/constants");

const executeOrder = (order) => {
  const instrument = instruments.find(i => i.symbol === order.symbol);
  if (!instrument) return;

  const ltp = instrument.lastTradedPrice;
  let executionPrice = null;

  // Decide execution price
  if (order.orderType === ORDER_TYPE.MARKET) {
    executionPrice = ltp;
  } else {
    if (
      (order.side === ORDER_SIDE.BUY && order.price >= ltp) ||
      (order.side === ORDER_SIDE.SELL && order.price <= ltp)
    ) {
      executionPrice = order.price;
    }
  }

  // If not executable
  if (!executionPrice) return;

  // Create trade
  const trade = {
    tradeId: randomUUID(),
    orderId: order.orderId,
    symbol: order.symbol,
    quantity: order.quantity,
    price: executionPrice,
    tradeTime: new Date()
  };

  trades.push(trade);

  // Update portfolio
  const holding = portfolio.get(order.symbol);

  if (order.side === ORDER_SIDE.BUY) {
    if (!holding) {
      portfolio.set(order.symbol, {
        symbol: order.symbol,
        quantity: order.quantity,
        averagePrice: executionPrice
      });
    } else {
      const totalQty = holding.quantity + order.quantity;
      const totalCost =
        holding.quantity * holding.averagePrice +
        order.quantity * executionPrice;

      holding.quantity = totalQty;
      holding.averagePrice = totalCost / totalQty;
    }
  }

  // Update order status
  order.status = ORDER_STATUS.EXECUTED;
};

module.exports = {
  executeOrder
};
