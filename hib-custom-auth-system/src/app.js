import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth.routes.js";

const app = express();

// Parse JSON request bodies
app.use(express.json());

// Parse cookies from incoming requests
app.use(cookieParser());

// Add common HTTP security headers
app.use(helmet());

// Allow frontend application to call backend APIs
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

// Protect login endpoint from brute-force attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/auth/login", loginLimiter);

// Register authentication routes
app.use("/auth", authRoutes);

export default app;