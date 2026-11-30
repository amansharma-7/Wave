const { createClient } = require("redis");
const dotenv = require("dotenv");

dotenv.config();

const redis = createClient({
  url: process.env.REDIS_URL,
});

redis.on("error", function (err) {
  console.error("Redis Client Error", err);
});

redis.on("connect", () => {
  console.log("Redis connecting...");
});

redis.on("ready", () => {
  console.log("Redis connected and ready!");
});

const connectRedis = async () => {
  try {
    if (!redis.isOpen) {
      await redis.connect();
    }

    console.log("Redis connection established");
  } catch (err) {
    console.error("Redis Connection Failed:", err);
  }
};

// Heartbeat every 5 days
const FIVE_DAYS = 5 * 24 * 60 * 60 * 1000;

setInterval(async () => {
  try {
    if (redis.isReady) {
      const response = await redis.ping();
      console.log("Redis heartbeat:", response);
    } else {
      console.log("Redis heartbeat skipped: Redis not ready");
    }
  } catch (err) {
    console.error("Redis heartbeat failed:", err.message);
  }
}, FIVE_DAYS);

module.exports = { redis, connectRedis };
