import request from 'supertest';
import app from '../index.js';

/**
 * Unit tests for GET /snacks/:id and GET /electronics/:id endpoints.
 * Validates: Requirements 4.1, 4.2, 5.1, 5.2
 */

describe('GET /snacks/:id', () => {
  // Validates: Requirement 4.1
  test('returns the correct snack for a valid ID ', async () => {
    const res = await request(app).get('/snacks/1');
    expect(res.body).toEqual({ id: 1, name: 'Chips', price: 2.99, quantity: 50 });
  });

  test('returns snack with id 2', async () => {
    const res = await request(app).get('/snacks/2');
    expect(res.body).toEqual({ id: 2, name: 'Cookies', price: 3.49, quantity: 30 });
  });

  test('returns snack with id 7', async () => {
    const res = await request(app).get('/snacks/7');
    expect(res.body).toEqual({ id: 7, name: 'Trail Mix', price: 5.99, quantity: 25 });
  });

  test('returns snack with id 10', async () => {
    const res = await request(app).get('/snacks/10');
    expect(res.body).toEqual({ id: 10, name: 'Rice Cakes', price: 3.99, quantity: 35 });
  });

  // Validates: Requirement 4.2
  test('returns not-found error with error message for non-existent ID', async () => {
    const res = await request(app).get('/snacks/999');
    expect(res.body).toEqual({ error: 'Item not found' });
  });

  test('returns not-found error for ID 0', async () => {
    const res = await request(app).get('/snacks/0');
    expect(res.body).toEqual({ error: 'Item not found' });
  });
});

describe('GET /electronics/:id', () => {
  // Validates: Requirement 5.1
  test('returns the correct electronic for a valid ID ', async () => {
    const res = await request(app).get('/electronics/1');
    expect(res.body).toEqual({ id: 1, name: 'Headphones', price: 29.99, quantity: 20 });
  });

  test('returns electronic with id 2', async () => {
    const res = await request(app).get('/electronics/2');
    expect(res.body).toEqual({ id: 2, name: 'USB Cable', price: 9.99, quantity: 100 });
  });

  test('returns electronic with id 8', async () => {
    const res = await request(app).get('/electronics/8');
    expect(res.body).toEqual({ id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 });
  });

  test('returns electronic with id 10', async () => {
    const res = await request(app).get('/electronics/10');
    expect(res.body).toEqual({ id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 });
  });

  // Validates: Requirement 5.2
  test('returns not-found error with error message for non-existent ID', async () => {
    const res = await request(app).get('/electronics/999');
    expect(res.body).toEqual({ error: 'Item not found' });
  });

  test('returns not-found error for ID 0', async () => {
    const res = await request(app).get('/electronics/0');
    expect(res.body).toEqual({ error: 'Item not found' });
  });
});
