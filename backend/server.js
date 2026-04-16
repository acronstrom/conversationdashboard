const express = require("express");
const cors = require("cors");
const config = require("./config/database");
const dataRoutes = require("./routes/dataRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors(config.cors));
app.use(express.json());

// Routes
app.use("/api", dataRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(config.port, () => {
  console.log(`Server is running on http://localhost:${config.port}`);
  console.log(`Health check available at http://localhost:${config.port}/health`);
});
