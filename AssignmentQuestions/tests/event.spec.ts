import { test, expect } from '@playwright/test';
import { login } from './login.helper';
import { EventsPage } from './EventsPage';

test('Search reduces visible event count', async ({ page }) => {
  await login(page, 'your@email.com', 'yourpassword');

  const eventsPage = new EventsPage(page);
  await eventsPage.navigate();

  const totalBefore: number = await eventsPage.getCardCount();
  expect(totalBefore).toBeGreaterThan(0);

  await eventsPage.searchFor('Mumbai');

  const totalAfter: number = await eventsPage.getCardCount();
  expect(totalAfter).toBeLessThan(totalBefore);

  const firstTitle: string = await eventsPage.getFirstCardTitle();
  expect(firstTitle.toLowerCase()).toContain('mumbai');
});