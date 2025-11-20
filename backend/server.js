const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { USE_MEMORY } = require("./config/runtime");

dotenv.config();

const app = express();
const corsOrigin = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(express.json());

if (USE_MEMORY) {
  console.warn("Running in memory mode. No MongoDB connection will be established.");
} else {
  connectDB();
}

app.get("/", (_, res) => res.json({ message: "Homework Tracker API" }));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));