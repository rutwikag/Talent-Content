const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User');

const SECRET_KEY = "your_secret_key"; 
router.post('/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate required fields
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        console.log("Request body:", req.body);

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash the password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({ username, email, password: hashedPassword });
        console.log("New user:", newUser);
        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.error("Error during signup:", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// ✅ Login User
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Compare hashed passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Generate JWT token
        const token = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: '1h' });

        res.json({ message: "Login successful", email: user.email});
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
});

// PUBLIC profile route for searched users (only return public fields)
router.get('/public-profile/:email', async (req, res) => {
    const { email } = req.params;
  
    try {
      const user = await User.findOne({ email }).select('fullName email gender profession jobDescription');
      if (!user) return res.status(404).json({ message: 'User not found' });
  
      res.json(user);
    } catch (err) {
      console.error('Public profile fetch error:', err);
      res.status(500).json({ message: 'Server error' });
    }
  });
  

module.exports = router;
