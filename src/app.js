const express = require("express");
const cors = require("cors");

const instrumentsRoutes = require("./routes/instruments.routes");

const ordersRoutes = require("./routes/orders.routes");

const tradesRoutes = require("./routes/trades.routes");

const portfolioRoutes = require("./routes/portfolio.routes");


const app = express();

app.use(cors());
app.use(express.json({
  strict: false
}));

app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

app.use("/api/v1/instruments", instrumentsRoutes);
app.use("/api/v1/orders", ordersRoutes);
app.use("/api/v1/trades", tradesRoutes);
app.use("/api/v1/portfolio", portfolioRoutes);


module.exports = app;
