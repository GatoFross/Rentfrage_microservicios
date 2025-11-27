const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// In-memory database for users
let users = [];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'users-service' });
});

// Get all users
app.get('/api/users', (req, res) => {
  // Return users without sensitive data
  const sanitizedUsers = users.map(({ password, ...user }) => user);
  res.json(sanitizedUsers);
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  const { password, ...sanitizedUser } = user;
  res.json(sanitizedUser);
});

// Create a new user
app.post('/api/users', (req, res) => {
  const { name, email, password, phone, role } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  // Check if email already exists
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  const newUser = {
    id: uuidv4(),
    name,
    email,
    password, // In production, this should be hashed
    phone: phone || '',
    role: role || 'tenant', // 'tenant' or 'owner'
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  users.push(newUser);
  
  const { password: _, ...sanitizedUser } = newUser;
  res.status(201).json(sanitizedUser);
});

// Update a user
app.put('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { name, email, phone, role } = req.body;
  
  // Check if new email is already taken by another user
  if (email && email !== users[index].email) {
    if (users.find(u => u.email === email)) {
      return res.status(409).json({ error: 'Email already registered' });
    }
  }

  users[index] = {
    ...users[index],
    name: name || users[index].name,
    email: email || users[index].email,
    phone: phone !== undefined ? phone : users[index].phone,
    role: role || users[index].role,
    updatedAt: new Date().toISOString()
  };

  const { password, ...sanitizedUser } = users[index];
  res.json(sanitizedUser);
});

// Delete a user
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  users.splice(index, 1);
  res.status(204).send();
});

// Get users by role
app.get('/api/users/role/:role', (req, res) => {
  const { role } = req.params;
  const filteredUsers = users.filter(u => u.role === role);
  const sanitizedUsers = filteredUsers.map(({ password, ...user }) => user);
  res.json(sanitizedUsers);
});

app.listen(PORT, () => {
  console.log(`Users service running on port ${PORT}`);
});

module.exports = app;
