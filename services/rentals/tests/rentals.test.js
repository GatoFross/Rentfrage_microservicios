const request = require('supertest');
const app = require('../src/index');

describe('Rentals Service', () => {
  let createdRentalId;
  const testHouseId = 'test-house-123';
  const testTenantId = 'test-tenant-456';

  describe('Health Check', () => {
    it('should return OK status', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('OK');
      expect(res.body.service).toBe('rentals-service');
    });
  });

  describe('POST /api/rentals', () => {
    it('should create a new rental', async () => {
      const rentalData = {
        houseId: testHouseId,
        tenantId: testTenantId,
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        monthlyRent: 1500
      };

      const res = await request(app)
        .post('/api/rentals')
        .send(rentalData);

      expect(res.statusCode).toBe(201);
      expect(res.body.houseId).toBe(rentalData.houseId);
      expect(res.body.tenantId).toBe(rentalData.tenantId);
      expect(res.body.monthlyRent).toBe(rentalData.monthlyRent);
      expect(res.body.status).toBe('active');
      expect(res.body.id).toBeDefined();
      createdRentalId = res.body.id;
    });

    it('should return 400 if required fields are missing', async () => {
      const res = await request(app)
        .post('/api/rentals')
        .send({ houseId: 'some-house' });

      expect(res.statusCode).toBe(400);
    });

    it('should return 409 if house is already rented', async () => {
      const res = await request(app)
        .post('/api/rentals')
        .send({
          houseId: testHouseId, // Same house
          tenantId: 'another-tenant',
          startDate: '2024-02-01',
          monthlyRent: 1600
        });

      expect(res.statusCode).toBe(409);
    });
  });

  describe('GET /api/rentals', () => {
    it('should return all rentals', async () => {
      const res = await request(app).get('/api/rentals');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('GET /api/rentals/:id', () => {
    it('should return a rental by ID', async () => {
      const res = await request(app).get(`/api/rentals/${createdRentalId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.id).toBe(createdRentalId);
    });

    it('should return 404 for non-existent rental', async () => {
      const res = await request(app).get('/api/rentals/non-existent-id');
      expect(res.statusCode).toBe(404);
    });
  });

  describe('PUT /api/rentals/:id', () => {
    it('should update a rental', async () => {
      const updateData = { monthlyRent: 1700, status: 'completed' };
      const res = await request(app)
        .put(`/api/rentals/${createdRentalId}`)
        .send(updateData);

      expect(res.statusCode).toBe(200);
      expect(res.body.monthlyRent).toBe(1700);
      expect(res.body.status).toBe('completed');
    });
  });

  describe('DELETE /api/rentals/:id', () => {
    it('should delete a rental', async () => {
      const res = await request(app).delete(`/api/rentals/${createdRentalId}`);
      expect(res.statusCode).toBe(204);
    });

    it('should return 404 for non-existent rental', async () => {
      const res = await request(app).delete('/api/rentals/non-existent-id');
      expect(res.statusCode).toBe(404);
    });
  });
});
