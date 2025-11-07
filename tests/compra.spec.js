import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://jpetstore.aspectran.com/order/viewOrder?orderId=44678&submitted=true');
  await page.getByRole('link', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#SidebarContent').getByRole('link', { name: 'Fish' }).click();
  await page.getByRole('link', { name: 'FI-SW-01' }).click();
  await page.getByRole('link', { name: 'Add to Cart' }).first().click();
  await page.getByRole('link', { name: 'Proceed to Checkout' }).click();
  await page.locator('input[name="billZip"]').click();
  await page.locator('input[name="billZip"]').fill('53453');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.locator('#jpetstore-content')).toContainText('Thank you, your order has been submitted.');
});