const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "ai-hotel-db",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "ai_hotel",
  port: process.env.DB_PORT || 5432,
});

module.exports = pool;