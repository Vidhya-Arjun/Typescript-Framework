// login.helper.js
import { expect, Page, Locator } from '@playwright/test';

 
export async function login(page :Page, email :string, password :string) {
  await page.goto('https://eventhub.rahulshettyacademy.com/login');
  await page.getByPlaceholder('you@email.com').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events' }).nth(0)).toBeVisible();
  await page.screenshot({ path: 'eventhubscreenshot.png' });

}
 
export async function getEventTitles(page:Page) {
  const cards :Locator= page.locator('[data-testid="event-card"]');
  const count :number = await cards.count();
  await page.screenshot({ path: 'screenshot.png' });
  const titles :string[] = [];
  for (let i = 0; i < count; i++) {
  const title: string = await cards.nth(i).locator('h3.font-semibold').innerText();
    titles.push(title);

  }
  return titles;
}
 
