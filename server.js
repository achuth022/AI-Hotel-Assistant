const express = require("express");

const app = express();
const pool = require("./db");
const redisClient = require("./redisClient");

app.use(express.json());

let bookings = [];

// Home route
app.get("/", (req, res) => {
  res.send("AI Hotel Assistant Running 🚀");
});

// Delay function
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Chat API
app.post("/chat", async (req, res) => {
  const { message, version } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const cacheKey = `${version || "v1"}:${message}`;

  try {
    // Check Redis
    let cachedResponse;

    try {
    cachedResponse = await redisClient.get(cacheKey);
    } catch (err) {
    console.log("Redis not available, skipping cache");
    }

    if (cachedResponse) {
      console.log("Cache HIT ⚡");
      return res.json(JSON.parse(cachedResponse));
    }

    console.log("Cache MISS ❌");

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 500));

    let response;

    if (version === "v2") {
      response = `🤖 Smart AI: I understand you asked "${message}". Here's a better response.`;
    } else {
      response = `🤖 Basic AI: You said "${message}"`;
    }

    const result = {
      version: version || "v1",
      response
    };

    // Redis store
try {
  await redisClient.set(cacheKey, JSON.stringify(result), {
    EX: 60
  });
} catch (err) {
  console.log("Redis not available, skipping set");
}

    res.json(result);

  } catch (err) {
    console.error("Redis error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

//  Booking API 
app.post("/booking", async (req, res) => {
  const { user, room, date } = req.body;

  if (!user || !room || !date) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO bookings (username, room, date) VALUES ($1, $2, $3) RETURNING *",
      [user, room, date]
    );

    res.status(201).json({
      message: "Booking saved to DB",
      booking: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

//Get bookings
app.get("/bookings", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM bookings");

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});