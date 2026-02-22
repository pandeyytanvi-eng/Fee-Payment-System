const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const feeRoutes = require("./routes/feeroute");
const paymentRoutes = require("./routes/paymentroute");
const cors = require("cors");



// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();
// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/fee", feeRoutes);
app.use("/api/payment", paymentRoutes);

// Default Route
app.get("/", (req, res) => {
  res.send("💰 Fee Payment System API is running...");
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

