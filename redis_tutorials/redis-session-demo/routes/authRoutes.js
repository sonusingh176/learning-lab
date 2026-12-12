
import express from "express";

// Controller se login function import karna
import {
  login,
  logout,
} from "../controllers/authController.js";



// Authentication middleware
import { isAuthenticated } from "../middleware/authMiddleware.js";

// Router object create karna
const router = express.Router();

// Login API
router.post("/login", login);


// Logout API (protected)
router.post("/logout", isAuthenticated, logout);

// Router export karna
export default router;




