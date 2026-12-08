import jwt from "jsonwebtoken";
import crypto from "crypto";
import 'dotenv/config';

// Generate a short-lived JWT access token
export const generateAccessToken = (user) => {
    return jwt.sign({
        userId: user.id,
        email: user.email,
    },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn: process.env.JWT_ACCESS_TTL || "15m",
        }
    );
}


// Generate a cryptographically secure refresh token
export const generateRefreshToken = () =>{
    return crypto.randomBytes(48).toString("hex");
}

// Never store the original refresh token in the database
export const hashRefreshToken = (token) => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};

// Calculate refresh token expiry
export const getRefreshExpiry = () => {
  const days = Number(process.env.JWT_REFRESH_TTL_DAYS || 30);

  return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
};

