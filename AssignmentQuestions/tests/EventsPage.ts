import { Page, Locator } from '@playwright/test';

export class EventsPage {
  private readonly page: Page;
  private readonly eventCards: Locator;
  private readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.eventCards = page.locator('[data-testid="event-card"]');
    this.searchInput = page.getByPlaceholder('Search events...');
  }

  async navigate(): Promise<void> {
    await this.page.goto('https://eventhub.rahulshettyacademy.com/events');
  }

  async searchFor(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
  }

  async getCardCount(): Promise<number> {
    return await this.eventCards.count();
  }

  async getFirstCardTitle(): Promise<string> {
    return await this.eventCards
      .first()
      .locator('[data-testid="event-title"]')
      .innerText();
  }
}