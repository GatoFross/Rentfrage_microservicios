const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// In-memory database for houses
let houses = [];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'houses-service' });
});

// Get all houses
app.get('/api/houses', (req, res) => {
  res.json(houses);
});

// Get house by ID
app.get('/api/houses/:id', (req, res) => {
  const house = houses.find(h => h.id === req.params.id);
  if (!house) {
    return res.status(404).json({ error: 'House not found' });
  }
  res.json(house);
});

// Create a new house
app.post('/api/houses', (req, res) => {
  const { title, description, address, price, bedrooms, bathrooms, area, ownerId } = req.body;
  
  if (!title || !address || !price) {
    return res.status(400).json({ error: 'Title, address, and price are required' });
  }

  const newHouse = {
    id: uuidv4(),
    title,
    description: description || '',
    address,
    price,
    bedrooms: bedrooms || 0,
    bathrooms: bathrooms || 0,
    area: area || 0,
    ownerId: ownerId || null,
    available: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  houses.push(newHouse);
  res.status(201).json(newHouse);
});

// Update a house
app.put('/api/houses/:id', (req, res) => {
  const index = houses.findIndex(h => h.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'House not found' });
  }

  const { title, description, address, price, bedrooms, bathrooms, area, available } = req.body;
  
  houses[index] = {
    ...houses[index],
    title: title || houses[index].title,
    description: description !== undefined ? description : houses[index].description,
    address: address || houses[index].address,
    price: price || houses[index].price,
    bedrooms: bedrooms !== undefined ? bedrooms : houses[index].bedrooms,
    bathrooms: bathrooms !== undefined ? bathrooms : houses[index].bathrooms,
    area: area !== undefined ? area : houses[index].area,
    available: available !== undefined ? available : houses[index].available,
    updatedAt: new Date().toISOString()
  };

  res.json(houses[index]);
});

// Delete a house
app.delete('/api/houses/:id', (req, res) => {
  const index = houses.findIndex(h => h.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'House not found' });
  }

  houses.splice(index, 1);
  res.status(204).send();
});

// Get available houses
app.get('/api/houses/status/available', (req, res) => {
  const availableHouses = houses.filter(h => h.available);
  res.json(availableHouses);
});

app.listen(PORT, () => {
  console.log(`Houses service running on port ${PORT}`);
});

module.exports = app;
