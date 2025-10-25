 
// C:\Users\reddy\cloudchat-app\backend\server.js
require('dotenv').config(); // Load environment variables from .env

const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
// Allows other domains (like the frontend) to talk to us
app.use(cors({ origin: '*' })); 
app.use(express.json()); // Allows the server to read JSON requests

// Root route (simple health check)
app.get('/', (req, res) => {
  res.send('CloudChat Backend is running!');
});

// API Endpoint to check DB and fetch posts
app.get('/api/posts', async (req, res) => {
  try {
    // Check DB connection by counting users
    const userCount = await prisma.user.count();

    // Fetch posts, including the username
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { username: true, avatarUrl: true } },
      },
    });

    res.json({
      status: 'ok',
      db_status: `Connected. Found ${userCount} user(s).`,
      posts: posts,
    });
  } catch (error) {
    console.error("DB or API Error:", error);
    res.status(500).json({ 
        status: 'error', 
        message: 'Could not connect to the database or fetch posts.', 
        error_details: error.message 
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});