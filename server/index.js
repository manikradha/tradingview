const express = require('express');
const cors = require('cors');
const { getAllTokens, getTokenById } = require('./tokenData');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/tokens', (req, res) => {
  try {
    const tokens = getAllTokens();
    res.json(tokens);
  } catch (error) {
    console.error('Error fetching tokens:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/tokens/:id', (req, res) => {
  try {
    const tokenId = req.params.id;
    const token = getTokenById(tokenId);
    
    if (!token) {
      return res.status(404).json({ error: 'Token not found' });
    }
    
    res.json(token);
  } catch (error) {
    console.error('Error fetching token details:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  GET /api/tokens - Get all tokens`);
  console.log(`  GET /api/tokens/:id - Get token by ID`);
  console.log(`  GET /api/health - Health check`);
});
