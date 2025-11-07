import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.getByRole('link', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByTitle('My Account').click();
  await page.getByRole('link', { name: 'My Account' }).click();
  await page.locator('input[name="firstName"]').click();
  await page.locator('input[name="firstName"]').fill('Juan Diego');
  await page.locator('input[name="lastName"]').click();
  await page.locator('input[name="lastName"]').fill('Gomez Loaiza');
  await page.getByRole('button', { name: 'Save Account Information' }).click();
  await expect(page.locator('#jpetstore-content')).toContainText('Your account has been updated.');
});