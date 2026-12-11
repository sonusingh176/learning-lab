
import express from "express";

// Controller se login function import karna
import { login } from "../controllers/authController.js";

// Router object create karna
const router = express.Router();

// Login API
router.post("/login", login);

// Router export karna
export default router;
