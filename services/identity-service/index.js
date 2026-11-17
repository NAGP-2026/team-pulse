const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4001;
const JWT_SECRET = process.env.JWT_SECRET || 'teampulse-super-secret-jwt-key-2026';

// In-memory mock database for users & employees
const users = [
  { id: 'u-1', email: 'employee@teampulse.com', name: 'Alice Smith', role: 'employee', department: 'Engineering' },
  { id: 'u-2', email: 'manager@teampulse.com', name: 'Bob Johnson', role: 'manager', department: 'Engineering' },
  { id: 'u-3', email: 'admin@teampulse.com', name: 'Carol Admin', role: 'admin', department: 'IT' }
];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'identity-service', timestamp: new Date() });
});

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials or user not found' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, department: user.department },
    JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department
    }
  });
});

// Verify token endpoint
app.post('/api/auth/verify', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or malformed authorization token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ valid: true, user: decoded });
  } catch (err) {
    res.status(401).json({ valid: false, error: 'Invalid or expired token' });
  }
});

// Get user profile
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Identity Service running on port ${PORT}`);
});
