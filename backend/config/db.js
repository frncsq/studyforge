// Import the PostgreSQL package.
// This package lets Node.js talk to PostgreSQL.
const { Pool } = require("pg");

// Load environment variables from the .env file.
// This keeps database credentials out of the code.
const dotenv = require("dotenv");
dotenv.config();

// Create an object with all the database connection information.
// Each value is read from the environment so the project stays secure and flexible.
const dbConfig = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT) || 5432,
};

// Create a PostgreSQL connection pool.
// A pool keeps multiple database connections open and reuses them.
const pool = new Pool(dbConfig);

// Create a function to test the database connection.
// It runs a very simple SQL query: SELECT 1.
// If the database is reachable, the query succeeds.
async function testConnection() {
  try {
    await pool.query("SELECT 1");
    console.log("✅ PostgreSQL Connected Successfully");
    return true;
  } catch (error) {
    console.error("❌ PostgreSQL connection failed:", error.message);
    return false;
  }
}

// Listen for unexpected database errors.
// This helps us catch connection problems early.
pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL error:", err.message);
});

// Export the pool and the connection test function.
module.exports = {
  pool,
  testConnection,
};
