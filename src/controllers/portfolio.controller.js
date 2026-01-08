const portfolio = require("../data/portfolio.data");
const instruments = require("../data/instruments.data");

const getPortfolio = (req, res) => {
  const result = [];

  portfolio.forEach((holding) => {
    const instrument = instruments.find(i => i.symbol === holding.symbol);
    const currentValue =
      instrument.lastTradedPrice * holding.quantity;

    result.push({
      symbol: holding.symbol,
      quantity: holding.quantity,
      averagePrice: holding.averagePrice,
      currentValue
    });
  });

  res.status(200).json(result);
};

module.exports = {
  getPortfolio
};
