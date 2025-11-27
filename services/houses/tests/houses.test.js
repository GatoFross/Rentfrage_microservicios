const request = require('supertest');
const app = require('../src/index');

describe('Houses Service', () => {
  let createdHouseId;

  describe('Health Check', () => {
    it('should return OK status', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('OK');
      expect(res.body.service).toBe('houses-service');
    });
  });

  describe('POST /api/houses', () => {
    it('should create a new house', async () => {
      const houseData = {
        title: 'Test House',
        description: 'A test house description',
        address: '123 Test Street',
        price: 1500,
        bedrooms: 3,
        bathrooms: 2,
        area: 150
      };

      const res = await request(app)
        .post('/api/houses')
        .send(houseData);

      expect(res.statusCode).toBe(201);
      expect(res.body.title).toBe(houseData.title);
      expect(res.body.address).toBe(houseData.address);
      expect(res.body.price).toBe(houseData.price);
      expect(res.body.id).toBeDefined();
      createdHouseId = res.body.id;
    });

    it('should return 400 if required fields are missing', async () => {
      const res = await request(app)
        .post('/api/houses')
        .send({ title: 'Incomplete House' });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/houses', () => {
    it('should return all houses', async () => {
      const res = await request(app).get('/api/houses');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('GET /api/houses/:id', () => {
    it('should return a house by ID', async () => {
      const res = await request(app).get(`/api/houses/${createdHouseId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.id).toBe(createdHouseId);
    });

    it('should return 404 for non-existent house', async () => {
      const res = await request(app).get('/api/houses/non-existent-id');
      expect(res.statusCode).toBe(404);
    });
  });

  describe('PUT /api/houses/:id', () => {
    it('should update a house', async () => {
      const updateData = { price: 2000 };
      const res = await request(app)
        .put(`/api/houses/${createdHouseId}`)
        .send(updateData);

      expect(res.statusCode).toBe(200);
      expect(res.body.price).toBe(2000);
    });
  });

  describe('DELETE /api/houses/:id', () => {
    it('should delete a house', async () => {
      const res = await request(app).delete(`/api/houses/${createdHouseId}`);
      expect(res.statusCode).toBe(204);
    });

    it('should return 404 for non-existent house', async () => {
      const res = await request(app).delete('/api/houses/non-existent-id');
      expect(res.statusCode).toBe(404);
    });
  });
});
