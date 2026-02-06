const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database connection
const db = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "user_registration"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL database");
});

// Create users table if it doesn't exist
const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        lastname VARCHAR(255) NOT NULL,
        country VARCHAR(100) NOT NULL,
        gender ENUM("male", "female", "other") NOT NULL,
        professional_background TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
`;

db.query(createTableQuery, (err) => {
    if (err) {
        console.error("Error creating table:", err);
    } else {
        console.log("Users table ready");
    }
});

// API Routes

// POST /api/users - Create a new user
app.post("/api/users", (req, res) => {
    const { name, lastname, country, gender, professional_background, message } = req.body;
    
    if (!name || !lastname || !country || !gender || !professional_background || !message) {
        return res.status(400).json({ message: "All fields are required" });
    }
    
    const query = "INSERT INTO users (name, lastname, country, gender, professional_background, message) VALUES (?, ?, ?, ?, ?, ?)";
    
    db.query(query, [name, lastname, country, gender, professional_background, message], (err, result) => {
        if (err) {
            console.error("Error inserting user:", err);
            return res.status(500).json({ message: "Error saving user data" });
        }
        res.status(201).json({ 
            message: "User registered successfully", 
            userId: result.insertId 
        });
    });
});

// GET /api/users - Get all users
app.get("/api/users", (req, res) => {
    const query = "SELECT * FROM users ORDER BY created_at DESC";
    
    db.query(query, (err, results) => {
        if (err) {
            console.error("Error fetching users:", err);
            return res.status(500).json({ message: "Error fetching user data" });
        }
        res.json(results);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
