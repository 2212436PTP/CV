const request = require('supertest');
const app = require('./server');

describe('Portfolio API', () => {
  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);
      
      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('GET /api/skills', () => {
    it('should return skills data', async () => {
      const response = await request(app)
        .get('/api/skills')
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('frontend');
      expect(response.body.data).toHaveProperty('backend');
      expect(response.body.data).toHaveProperty('tools');
    });
  });

  describe('GET /api/projects', () => {
    it('should return projects data', async () => {
      const response = await request(app)
        .get('/api/projects')
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body).toHaveProperty('count');
    });
  });

  describe('POST /api/contact', () => {
    it('should handle contact form submission', async () => {
      const contactData = {
        name: 'Test User',
        email: 'test@example.com',
        message: 'This is a test message'
      };

      const response = await request(app)
        .post('/api/contact')
        .send(contactData)
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('received successfully');
    });

    it('should return error for missing fields', async () => {
      const response = await request(app)
        .post('/api/contact')
        .send({ name: 'Test User' })
        .expect(400);
      
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('required');
    });
  });

  describe('404 handler', () => {
    it('should return 404 for unknown endpoints', async () => {
      const response = await request(app)
        .get('/api/unknown')
        .expect(404);
      
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('not found');
    });
  });
});
