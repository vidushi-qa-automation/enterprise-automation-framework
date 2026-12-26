import { test, expect } from '@playwright/test';

test.describe('JSONPlaceholder API - example contract checks', () => {
  test('GET post returns the expected resource shape', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({ userId: 1, id: 1 });
    expect(typeof body.title).toBe('string');
    expect(typeof body.body).toBe('string');
  });

  test('POST returns a simulated resource response', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: {
        title: 'QA portfolio example',
        body: 'Synthetic test payload',
        userId: 1,
      },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('QA portfolio example');
    expect(body.userId).toBe(1);
    expect(body.id).toBeTruthy();
  });
});
