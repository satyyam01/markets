const trades = require("../data/trades.data");

const getTrades = (req, res) => {
  res.status(200).json(trades);
};

module.exports = {
  getTrades
};
