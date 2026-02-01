
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import signupRouter from './routers/signup.js';
import loginRouter from "./routers/login.js"; 
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;

// For __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// data base concetion 
  mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
  });
  

// Static Page Routes
app.get("/", (req, res) => res.render("index"));
app.get("/gallery", (req, res) => res.render("gallery")); 
app.get("/contact", (req, res) => res.render("contact"));
app.get("/service", (req, res) => res.render("service"));
app.get("/news", (req, res) => res.render("news"));
app.get("/signup", (req, res) => res.render("signup"));
app.get("/login", (req, res) => res.render("login"));
// app.get("/exam",(req,res)=>res.render("exam"));
// app.get("/update", (req, res) => res.render("update")); // Optional

// Use Routers
app.use("/", signupRouter);
app.use("/", loginRouter); // ✅ Fixed: Using login router

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});




