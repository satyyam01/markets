const instruments = require("../data/instruments.data");

const getAllInstruments = (req, res) => {
  res.status(200).json(instruments);
};

module.exports = {
  getAllInstruments
};
