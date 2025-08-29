const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3001;

// In-memory storage
const users = new Map();
const sessions = new Map();

app.use(cors({
  origin: [
    'http://localhost:5000', 
    'http://127.0.0.1:5000', 
    /\.replit\.dev$/,
    /\.repl\.co$/,
    /\.replit\.app$/
  ],
  credentials: true
}));
app.use(express.json());

// Auth endpoints
app.get('/api/auth/user', (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token || !sessions.has(token)) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  const userId = sessions.get(token);
  const user = users.get(userId);
  
  if (!user) {
    return res.status(401).json({ error: 'User not found' });
  }
  
  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, name, avatar } = req.body;
  
  if (!email || !name) {
    return res.status(400).json({ error: 'Email and name are required' });
  }
  
  // Find or create user
  let user = Array.from(users.values()).find(u => u.email === email);
  
  if (!user) {
    user = {
      id: uuidv4(),
      email,
      name,
      avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
      createdAt: new Date().toISOString()
    };
    users.set(user.id, user);
  } else {
    // Update user info
    user.name = name;
    if (avatar) user.avatar = avatar;
  }
  
  // Create session
  const token = uuidv4();
  sessions.set(token, user.id);
  
  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar
    }
  });
});

app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];
  
  if (token && sessions.has(token)) {
    sessions.delete(token);
  }
  
  res.json({ success: true });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Auth server running on port ${PORT}`);
});