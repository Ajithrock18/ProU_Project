const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");



const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);


// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
