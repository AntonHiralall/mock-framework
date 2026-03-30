import { expect, test } from '@playwright/test';

test.describe('Sauce Demo store', () => {
  test('shows the store title on the home page', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /Sauce Demo/i })).toBeVisible();
  });

  test('search with nonsense query shows no results', async ({ page }) => {
    const uniqueQuery = `zzzznomatch_${Date.now()}`;
    await page.goto(`/search?q=${encodeURIComponent(uniqueQuery)}`);

    await expect(
      page.getByText(new RegExp(`No results found for\\s+${uniqueQuery}`, 'i')),
    ).toBeVisible();
  });

  test('catalog lists multiple products including Grey jacket', async ({
    page,
  }) => {
    await page.goto('/collections/all');

    await expect(
      page.getByRole('heading', { name: 'Products', exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Grey jacket', exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Noir jacket', exact: true }),
    ).toBeVisible();
  });
});
