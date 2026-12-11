
import { createClient } from "redis";

// Redis client create kar rahe hain
const redisClient = createClient({
  url: "redis://127.0.0.1:6379",
});

// Redis connection error handle karna
redisClient.on("error", (error) => {
  console.log("Redis Error:", error);
});

// Redis se connection establish karna
await redisClient.connect();

// Redis client export kar rahe hain
export default redisClient;
