import request from 'supertest';
import app from '../index.js';

/**
 * Unit tests for GET / root endpoint.
 * Validates: Requirements 3.1, 3.2, 6.1, 6.2, 6.3, 7.3, 8.5, 8.6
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

describe('GET /', () => {
  // Validates: Requirements 3.1, 3.2
  test('returns both collections ', async () => {
    const res = await request(app).get('/');
    expect(res.body).toEqual({ snacks: expectedSnacks, electronics: expectedElectronics });
  });

  // Validates: Requirement 6.1
  test('category=snacks returns only snacks', async () => {
    const res = await request(app).get('/?category=snacks');
    expect(res.body).toEqual(expectedSnacks);
  });

  // Validates: Requirement 6.2
  test('category=electronics returns only electronics', async () => {
    const res = await request(app).get('/?category=electronics');
    expect(res.body).toEqual(expectedElectronics);
  });

  // Validates: Requirement 6.3
  test('invalid category returns error', async () => {
    const res = await request(app).get('/?category=toys');
    expect(res.body).toEqual({ error: "Invalid category. Use 'snacks' or 'electronics'." });
  });

  // Validates: Requirement 7.3
  describe('maxPrice filtering', () => {
    test('filters both collections when no category', async () => {
      const res = await request(app).get('/?maxPrice=5');
      // All snacks have price <= 5 except Trail Mix (5.99) and Beef Jerky (7.99)
      expect(res.body.snacks).toEqual([
        { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
        { id: 2, name: 'Cookies', price: 3.49, quantity: 30 },
        { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
        { id: 4, name: 'Pretzels', price: 4.49, quantity: 40 },
        { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
        { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
        { id: 8, name: 'Gummy Bears', price: 3.25, quantity: 90 },
        { id: 10, name: 'Rice Cakes', price: 3.99, quantity: 35 },
      ]);
      expect(res.body.electronics).toEqual([]);
    });

    test('filters category=snacks by maxPrice', async () => {
      const res = await request(app).get('/?category=snacks&maxPrice=3');
      expect(res.body).toEqual([
        { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
        { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
        { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
        { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
      ]);
    });

    test('filters category=electronics by maxPrice', async () => {
      const res = await request(app).get('/?category=electronics&maxPrice=20');
      expect(res.body).toEqual([
        { id: 2, name: 'USB Cable', price: 9.99, quantity: 100 },
        { id: 3, name: 'Mouse', price: 19.99, quantity: 45 },
        { id: 6, name: 'USB Hub', price: 14.99, quantity: 60 },
        { id: 8, name: 'HDMI Cable', price: 7.99, quantity: 80 },
        { id: 10, name: 'Phone Charger', price: 12.99, quantity: 90 },
      ]);
    });

    test('returns error for invalid maxPrice', async () => {
      const res = await request(app).get('/?maxPrice=abc');
      expect(res.body).toEqual({ error: 'Invalid maxPrice. Must be a positive number.' });
    });

    test('returns error for negative maxPrice', async () => {
      const res = await request(app).get('/?maxPrice=-1');
      expect(res.body).toEqual({ error: 'Invalid maxPrice. Must be a positive number.' });
    });
  });

  // Validates: Requirements 8.5, 8.6
  describe('sort', () => {
    test('sort=asc sorts both collections ascending', async () => {
      const res = await request(app).get('/?sort=asc');
      // Verify ascending order
      for (let i = 1; i < res.body.snacks.length; i++) {
        expect(res.body.snacks[i].price).toBeGreaterThanOrEqual(res.body.snacks[i - 1].price);
      }
      for (let i = 1; i < res.body.electronics.length; i++) {
        expect(res.body.electronics[i].price).toBeGreaterThanOrEqual(res.body.electronics[i - 1].price);
      }
      expect(res.body.snacks).toHaveLength(10);
      expect(res.body.electronics).toHaveLength(10);
    });

    test('sort=desc sorts both collections descending', async () => {
      const res = await request(app).get('/?sort=desc');
      for (let i = 1; i < res.body.snacks.length; i++) {
        expect(res.body.snacks[i].price).toBeLessThanOrEqual(res.body.snacks[i - 1].price);
      }
      for (let i = 1; i < res.body.electronics.length; i++) {
        expect(res.body.electronics[i].price).toBeLessThanOrEqual(res.body.electronics[i - 1].price);
      }
    });

    test('sort=asc with category=snacks sorts snacks ascending', async () => {
      const res = await request(app).get('/?category=snacks&sort=asc');
      expect(Array.isArray(res.body)).toBe(true);
      for (let i = 1; i < res.body.length; i++) {
        expect(res.body[i].price).toBeGreaterThanOrEqual(res.body[i - 1].price);
      }
      expect(res.body).toHaveLength(10);
    });

    test('sort=desc with category=electronics sorts electronics descending', async () => {
      const res = await request(app).get('/?category=electronics&sort=desc');
      expect(Array.isArray(res.body)).toBe(true);
      for (let i = 1; i < res.body.length; i++) {
        expect(res.body[i].price).toBeLessThanOrEqual(res.body[i - 1].price);
      }
      expect(res.body).toHaveLength(10);
    });

    test('returns error for invalid sort value', async () => {
      const res = await request(app).get('/?sort=invalid');
      expect(res.body).toEqual({ error: "Invalid sort. Use 'asc' or 'desc'." });
    });
  });

  // Validates: Requirement 8.9
  describe('combined maxPrice + sort', () => {
    test('filters then sorts ascending without category', async () => {
      const res = await request(app).get('/?maxPrice=20&sort=asc');
      // All snacks are <= 20, so all 10 should be present sorted
      expect(res.body.snacks).toHaveLength(10);
      for (let i = 1; i < res.body.snacks.length; i++) {
        expect(res.body.snacks[i].price).toBeGreaterThanOrEqual(res.body.snacks[i - 1].price);
      }
      // Electronics <= 20: HDMI Cable(7.99), USB Cable(9.99), Phone Charger(12.99), USB Hub(14.99), Mouse(19.99)
      expect(res.body.electronics).toHaveLength(5);
      for (let i = 1; i < res.body.electronics.length; i++) {
        expect(res.body.electronics[i].price).toBeGreaterThanOrEqual(res.body.electronics[i - 1].price);
      }
    });

    test('filters then sorts descending with category=snacks', async () => {
      const res = await request(app).get('/?category=snacks&maxPrice=3&sort=desc');
      expect(res.body).toEqual([
        { id: 1, name: 'Chips', price: 2.99, quantity: 50 },
        { id: 6, name: 'Granola Bar', price: 2.50, quantity: 70 },
        { id: 5, name: 'Popcorn', price: 1.99, quantity: 60 },
        { id: 3, name: 'Candy Bar', price: 1.25, quantity: 80 },
      ]);
    });
  });
});
