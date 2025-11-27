const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

// In-memory database for rentals
let rentals = [];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'rentals-service' });
});

// Get all rentals
app.get('/api/rentals', (req, res) => {
  res.json(rentals);
});

// Get rental by ID
app.get('/api/rentals/:id', (req, res) => {
  const rental = rentals.find(r => r.id === req.params.id);
  if (!rental) {
    return res.status(404).json({ error: 'Rental not found' });
  }
  res.json(rental);
});

// Create a new rental
app.post('/api/rentals', (req, res) => {
  const { houseId, tenantId, startDate, endDate, monthlyRent } = req.body;
  
  if (!houseId || !tenantId || !startDate || !monthlyRent) {
    return res.status(400).json({ error: 'houseId, tenantId, startDate, and monthlyRent are required' });
  }

  // Check if house is already rented (active rental exists)
  const activeRental = rentals.find(r => r.houseId === houseId && r.status === 'active');
  if (activeRental) {
    return res.status(409).json({ error: 'House is already rented' });
  }

  const newRental = {
    id: uuidv4(),
    houseId,
    tenantId,
    startDate,
    endDate: endDate || null,
    monthlyRent,
    status: 'active', // 'active', 'completed', 'cancelled'
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  rentals.push(newRental);
  res.status(201).json(newRental);
});

// Update a rental
app.put('/api/rentals/:id', (req, res) => {
  const index = rentals.findIndex(r => r.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Rental not found' });
  }

  const { endDate, monthlyRent, status } = req.body;
  
  rentals[index] = {
    ...rentals[index],
    endDate: endDate !== undefined ? endDate : rentals[index].endDate,
    monthlyRent: monthlyRent || rentals[index].monthlyRent,
    status: status || rentals[index].status,
    updatedAt: new Date().toISOString()
  };

  res.json(rentals[index]);
});

// Delete a rental
app.delete('/api/rentals/:id', (req, res) => {
  const index = rentals.findIndex(r => r.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Rental not found' });
  }

  rentals.splice(index, 1);
  res.status(204).send();
});

// Get rentals by tenant
app.get('/api/rentals/tenant/:tenantId', (req, res) => {
  const tenantRentals = rentals.filter(r => r.tenantId === req.params.tenantId);
  res.json(tenantRentals);
});

// Get rentals by house
app.get('/api/rentals/house/:houseId', (req, res) => {
  const houseRentals = rentals.filter(r => r.houseId === req.params.houseId);
  res.json(houseRentals);
});

// Get active rentals
app.get('/api/rentals/status/active', (req, res) => {
  const activeRentals = rentals.filter(r => r.status === 'active');
  res.json(activeRentals);
});

app.listen(PORT, () => {
  console.log(`Rentals service running on port ${PORT}`);
});

module.exports = app;
