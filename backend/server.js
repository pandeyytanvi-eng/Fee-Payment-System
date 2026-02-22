const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Import routes
const feeRoute = require("./routes/feeroute");
const paymentRoute = require("./routes/paymentroute");

// Middleware
app.use(cors());
app.use(express.json());

// Use routes
app.use("/fee", feeRoute);
app.use("/payment", paymentRoute);

// Test route
app.get("/", (req, res) => {
  res.send("Backend running");
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});