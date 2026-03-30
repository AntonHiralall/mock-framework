import { expect, test } from '@playwright/test';

test.describe('Petstore API', () => {
  test('returns pet details for a valid id', async ({ request }) => {
    const response = await request.get('pet/1');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({
      id: 1,
      name: expect.any(String),
      status: expect.any(String),
    });
  });

  test('rejects pet lookup when id is not a number', async ({ request }) => {
    const response = await request.get('pet/abc');

    expect(response.status()).toBe(400);
  });

  // List/filter endpoint (public Petstore often errors on POST /pet in shared demos).
  test('finds pets by status and returns a non-empty list', async ({
    request,
  }) => {
    const response = await request.get(
      'pet/findByStatus?status=available',
    );

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
    });
  });
});
