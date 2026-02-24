const request = require('supertest');
const app = require('../server');
const { clearOrders } = require('../data/orderStore');

describe('Order API', () => {
  beforeEach(() => {
    clearOrders();
  });

  test('GET /api/menu returns menu list', async () => {
    const response = await request(app).get('/api/menu');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('POST /api/orders creates order', async () => {
    const response = await request(app).post('/api/orders').send({
      items: [{ id: 1, quantity: 2 }],
      customer: {
        name: 'Femi',
        address: 'Lagos',
        phone: '08012345678'
      }
    });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.status).toBe('Order Received');
  });

  test('POST /api/orders validates payload', async () => {
    const response = await request(app).post('/api/orders').send({
      items: [],
      customer: {
        name: '',
        address: '',
        phone: ''
      }
    });

    expect(response.status).toBe(400);
  });

  test('PATCH /api/orders/:id/status updates status', async () => {
    const created = await request(app).post('/api/orders').send({
      items: [{ id: 1, quantity: 1 }],
      customer: {
        name: 'Tobi',
        address: 'Abuja',
        phone: '08000000000'
      }
    });

    const response = await request(app)
      .patch(`/api/orders/${created.body.id}/status`)
      .send({ status: 'Preparing' });

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('Preparing');
  });

  test('DELETE /api/orders/:id removes order', async () => {
    const created = await request(app).post('/api/orders').send({
      items: [{ id: 1, quantity: 1 }],
      customer: {
        name: 'Test',
        address: 'Address',
        phone: '08011111111'
      }
    });

    const response = await request(app).delete(`/api/orders/${created.body.id}`);
    expect(response.status).toBe(204);
  });
});