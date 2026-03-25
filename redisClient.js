const { createClient } = require("redis");

const redisClient = createClient({
  socket: {
    host: process.env.REDIS_HOST || "localhost",
    port: 6379,
  },
});

redisClient.connect().catch(console.error);

module.exports = redisClient;