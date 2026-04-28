import request from 'supertest';
import app from '../index.js';

/**
 * Unit tests for GET /snacks and GET /electronics collection endpoints.
 * Validates: Requirements 1.1, 1.2, 2.1, 2.2, 7.1, 7.2, 7.4, 8.1, 8.2, 8.3, 8.4, 8.8, 8.9
 */

const expectedSnacks = [
  { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
  { id: 2, name: 'Cookies', price: 3.49, quantity: 30 },
  { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
  { id: 4, name: 'Pretzels', price: 4.49, quantity: 40 },
  { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
  { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
  { id: 7, name: 'Trail Mix', price: 5.99, quantity: 25 },
  { id: 8, name: 'Gummy Bears', price: 3.25, quantity: 90 },
  { id: 9, name: 'Beef Jerky', price: 7.99, quantity: 15 },
  { id: 10, name: 'Rice Cakes', price: 3.99, quantity: 35 },
];

const expectedElectronics = [
  { id: 1, name: 'Headphones', price: 29.99, quantity: 20 },
  { id: 2, name: 'USB Cable', price: 9.99, quantity: 100 },
  { id: 3, name: 'Mouse', price: 19.99, quantity: 45 },
  { id: 4, name: 'Keyboard', price: 49.99, quantity: 30 },
  { id: 5, name: 'Webcam', price: 39.99, quantity: 25 },
  { id: 6, name: 'USB Hub', price: 14.99, quantity: 60 },
  { id: 7, name: 'Monitor Stand', price: 24.99, quantity: 15 },
  { id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 },
  { id: 9, name: 'Power Bank', price: 34.99, quantity: 35 },
  { id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 },
];

describe('GET /snacks', () => {
  // Validates: Requirements 1.1, 1.2
  test('returns all snacks ', async () => {
    const res = await request(app).get('/snacks');
    expect(res.body).toEqual(expectedSnacks);
  });

  // Validates: Requirement 7.1
  describe('maxPrice filtering', () => {
    test('returns only snacks with price <= maxPrice', async () => {
      const res = await request(app).get('/snacks?maxPrice=3');
      expect(res.body).toEqual([
        { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
        { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
        { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
        { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
      ]);
    });

    test('returns all snacks when maxPrice is higher than all prices', async () => {
      const res = await request(app).get('/snacks?maxPrice=100');
      expect(res.body).toEqual(expectedSnacks);
    });

    test('returns empty array when maxPrice is lower than all prices', async () => {
      const res = await request(app).get('/snacks?maxPrice=0.50');
      expect(res.body).toEqual([]);
    });
  });

  // Validates: Requirement 7.4
  describe('invalid maxPrice', () => {
    test('returns error for non-numeric maxPrice', async () => {
      const res = await request(app).get('/snacks?maxPrice=abc');
      expect(res.body).toEqual({ error: 'Invalid maxPrice. Must be a positive number.' });
    });

    test('returns error for negative maxPrice', async () => {
      const res = await request(app).get('/snacks?maxPrice=-5');
      expect(res.body).toEqual({ error: 'Invalid maxPrice. Must be a positive number.' });
    });

    test('returns error for zero maxPrice', async () => {
      const res = await request(app).get('/snacks?maxPrice=0');
      expect(res.body).toEqual({ error: 'Invalid maxPrice. Must be a positive number.' });
    });
  });

  // Validates: Requirements 8.1, 8.2
  describe('sort', () => {
    test('sort=asc returns snacks sorted by price ascending', async () => {
      const res = await request(app).get('/snacks?sort=asc');
      expect(res.body).toEqual([
        { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
        { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
        { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
        { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
        { id: 8, name: 'Gummy Bears', price: 3.25, quantity: 90 },
        { id: 2, name: 'Cookies', price: 3.49, quantity: 30 },
        { id: 10, name: 'Rice Cakes', price: 3.99, quantity: 35 },
        { id: 4, name: 'Pretzels', price: 4.49, quantity: 40 },
        { id: 7, name: 'Trail Mix', price: 5.99, quantity: 25 },
        { id: 9, name: 'Beef Jerky', price: 7.99, quantity: 15 },
      ]);
    });

    test('sort=desc returns snacks sorted by price descending', async () => {
      const res = await request(app).get('/snacks?sort=desc');
      expect(res.body).toEqual([
        { id: 9, name: 'Beef Jerky', price: 7.99, quantity: 15 },
        { id: 7, name: 'Trail Mix', price: 5.99, quantity: 25 },
        { id: 4, name: 'Pretzels', price: 4.49, quantity: 40 },
        { id: 10, name: 'Rice Cakes', price: 3.99, quantity: 35 },
        { id: 2, name: 'Cookies', price: 3.49, quantity: 30 },
        { id: 8, name: 'Gummy Bears', price: 3.25, quantity: 90 },
        { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
        { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
        { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
        { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
      ]);
    });
  });

  // Validates: Requirement 8.8
  describe('invalid sort', () => {
    test('returns error for invalid sort value', async () => {
      const res = await request(app).get('/snacks?sort=cheapest');
      expect(res.body).toEqual({ error: "Invalid sort. Use 'asc' or 'desc'." });
    });

    test('returns error for numeric sort value', async () => {
      const res = await request(app).get('/snacks?sort=123');
      expect(res.body).toEqual({ error: "Invalid sort. Use 'asc' or 'desc'." });
    });
  });

  // Validates: Requirement 8.9
  describe('combined maxPrice + sort', () => {
    test('filters by maxPrice then sorts ascending', async () => {
      const res = await request(app).get('/snacks?maxPrice=3&sort=asc');
      expect(res.body).toEqual([
        { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
        { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
        { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
        { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
      ]);
    });

    test('filters by maxPrice then sorts descending', async () => {
      const res = await request(app).get('/snacks?maxPrice=3&sort=desc');
      expect(res.body).toEqual([
        { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
        { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
        { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
        { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
      ]);
    });
  });
});

describe('GET /electronics', () => {
  // Validates: Requirements 2.1, 2.2
  test('returns all electronics ', async () => {
    const res = await request(app).get('/electronics');
    expect(res.body).toEqual(expectedElectronics);
  });

  // Validates: Requirement 7.2
  describe('maxPrice filtering', () => {
    test('returns only electronics with price <= maxPrice', async () => {
      const res = await request(app).get('/electronics?maxPrice=20');
      expect(res.body).toEqual([
        { id: 2, name: 'USB Cable', price: 9.99, quantity: 100 },
        { id: 3, name: 'Mouse', price: 19.99, quantity: 45 },
        { id: 6, name: 'USB Hub', price: 14.99, quantity: 60 },
        { id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 },
        { id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 },
      ]);
    });

    test('returns all electronics when maxPrice is higher than all prices', async () => {
      const res = await request(app).get('/electronics?maxPrice=500');
      expect(res.body).toEqual(expectedElectronics);
    });

    test('returns empty array when maxPrice is lower than all prices', async () => {
      const res = await request(app).get('/electronics?maxPrice=1');
      expect(res.body).toEqual([]);
    });
  });

  // Validates: Requirement 7.4
  describe('invalid maxPrice', () => {
    test('returns error for non-numeric maxPrice', async () => {
      const res = await request(app).get('/electronics?maxPrice=xyz');
      expect(res.body).toEqual({ error: 'Invalid maxPrice. Must be a positive number.' });
    });

    test('returns error for negative maxPrice', async () => {
      const res = await request(app).get('/electronics?maxPrice=-10');
      expect(res.body).toEqual({ error: 'Invalid maxPrice. Must be a positive number.' });
    });
  });

  // Validates: Requirements 8.3, 8.4
  describe('sort', () => {
    test('sort=asc returns electronics sorted by price ascending', async () => {
      const res = await request(app).get('/electronics?sort=asc');
      expect(res.body).toEqual([
        { id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 },
        { id: 2, name: 'USB Cable', price: 9.99, quantity: 100 },
        { id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 },
        { id: 6, name: 'USB Hub', price: 14.99, quantity: 60 },
        { id: 3, name: 'Mouse', price: 19.99, quantity: 45 },
        { id: 7, name: 'Monitor Stand', price: 24.99, quantity: 15 },
        { id: 1, name: 'Headphones', price: 29.99, quantity: 20 },
        { id: 9, name: 'Power Bank', price: 34.99, quantity: 35 },
        { id: 5, name: 'Webcam', price: 39.99, quantity: 25 },
        { id: 4, name: 'Keyboard', price: 49.99, quantity: 30 },
      ]);
    });

    test('sort=desc returns electronics sorted by price descending', async () => {
      const res = await request(app).get('/electronics?sort=desc');
      expect(res.body).toEqual([
        { id: 4, name: 'Keyboard', price: 49.99, quantity: 30 },
        { id: 5, name: 'Webcam', price: 39.99, quantity: 25 },
        { id: 9, name: 'Power Bank', price: 34.99, quantity: 35 },
        { id: 1, name: 'Headphones', price: 29.99, quantity: 20 },
        { id: 7, name: 'Monitor Stand', price: 24.99, quantity: 15 },
        { id: 3, name: 'Mouse', price: 19.99, quantity: 45 },
        { id: 6, name: 'USB Hub', price: 14.99, quantity: 60 },
        { id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 },
        { id: 2, name: 'USB Cable', price: 9.99, quantity: 100 },
        { id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 },
      ]);
    });
  });

  // Validates: Requirement 8.8
  describe('invalid sort', () => {
    test('returns error for invalid sort value', async () => {
      const res = await request(app).get('/electronics?sort=random');
      expect(res.body).toEqual({ error: "Invalid sort. Use 'asc' or 'desc'." });
    });
  });

  // Validates: Requirement 8.9
  describe('combined maxPrice + sort', () => {
    test('filters by maxPrice then sorts ascending', async () => {
      const res = await request(app).get('/electronics?maxPrice=25&sort=asc');
      expect(res.body).toEqual([
        { id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 },
        { id: 2, name: 'USB Cable', price: 9.99, quantity: 100 },
        { id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 },
        { id: 6, name: 'USB Hub', price: 14.99, quantity: 60 },
        { id: 3, name: 'Mouse', price: 19.99, quantity: 45 },
        { id: 7, name: 'Monitor Stand', price: 24.99, quantity: 15 },
      ]);
    });

    test('filters by maxPrice then sorts descending', async () => {
      const res = await request(app).get('/electronics?maxPrice=25&sort=desc');
      expect(res.body).toEqual([
        { id: 7, name: 'Monitor Stand', price: 24.99, quantity: 15 },
        { id: 3, name: 'Mouse', price: 19.99, quantity: 45 },
        { id: 6, name: 'USB Hub', price: 14.99, quantity: 60 },
        { id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 },
        { id: 2, name: 'USB Cable', price: 9.99, quantity: 100 },
        { id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 },
      ]);
    });
  });
});
