
import express from "express";
import loginuserdata from "../controllers/login.js";

const router = express.Router();

// Define POST route for login
router.post("/login", loginuserdata);

export default router;
