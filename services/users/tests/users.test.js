const request = require('supertest');
const app = require('../src/index');

describe('Users Service', () => {
  let createdUserId;

  describe('Health Check', () => {
    it('should return OK status', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('OK');
      expect(res.body.service).toBe('users-service');
    });
  });

  describe('POST /api/users', () => {
    it('should create a new user', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'testpassword',
        phone: '+1234567890',
        role: 'tenant'
      };

      const res = await request(app)
        .post('/api/users')
        .send(userData);

      expect(res.statusCode).toBe(201);
      expect(res.body.name).toBe(userData.name);
      expect(res.body.email).toBe(userData.email);
      expect(res.body.password).toBeUndefined(); // Password should not be returned
      expect(res.body.id).toBeDefined();
      createdUserId = res.body.id;
    });

    it('should return 400 if required fields are missing', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({ name: 'Incomplete User' });

      expect(res.statusCode).toBe(400);
    });

    it('should return 409 if email already exists', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({
          name: 'Duplicate User',
          email: 'test@example.com',
          password: 'password'
        });

      expect(res.statusCode).toBe(409);
    });
  });

  describe('GET /api/users', () => {
    it('should return all users', async () => {
      const res = await request(app).get('/api/users');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('GET /api/users/:id', () => {
    it('should return a user by ID', async () => {
      const res = await request(app).get(`/api/users/${createdUserId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.id).toBe(createdUserId);
      expect(res.body.password).toBeUndefined();
    });

    it('should return 404 for non-existent user', async () => {
      const res = await request(app).get('/api/users/non-existent-id');
      expect(res.statusCode).toBe(404);
    });
  });

  describe('PUT /api/users/:id', () => {
    it('should update a user', async () => {
      const updateData = { name: 'Updated User' };
      const res = await request(app)
        .put(`/api/users/${createdUserId}`)
        .send(updateData);

      expect(res.statusCode).toBe(200);
      expect(res.body.name).toBe('Updated User');
    });
  });

  describe('DELETE /api/users/:id', () => {
    it('should delete a user', async () => {
      const res = await request(app).delete(`/api/users/${createdUserId}`);
      expect(res.statusCode).toBe(204);
    });

    it('should return 404 for non-existent user', async () => {
      const res = await request(app).delete('/api/users/non-existent-id');
      expect(res.statusCode).toBe(404);
    });
  });
});
