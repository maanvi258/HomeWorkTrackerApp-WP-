const dotenv = require("dotenv");

dotenv.config();

const USE_MEMORY = process.env.DATA_MODE === "memory" || !process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

module.exports = { USE_MEMORY, JWT_SECRET };

