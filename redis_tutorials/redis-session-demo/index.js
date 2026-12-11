
import express from "express";
import session from "express-session";
import { RedisStore } from "connect-redis";

// Redis connection import karna
import redisClient from "./config/redis.js";

// Auth routes import karna
import authRoutes from "./routes/authRoutes.js";

const app = express();

// JSON request body read karna
app.use(express.json());

// Session middleware
app.use(
  session({
    store: new RedisStore({
      client: redisClient,
      prefix: "session:",
    }),
    secret: "my-secret-key-change-later",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 30 * 60 * 1000,
    },
  })
);

// Auth routes register karna
app.use("/api/auth", authRoutes);

// Server start karna
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
