const { expect } = require('@playwright/test');

class EventsPage {
  constructor(page) {
    this.page = page;
    this.browseEventsLink = page.getByRole('link', { name: 'Browse Events →', exact: true });
    this.heading = page.getByRole('heading', { name: 'Upcoming Events', exact: true });
  }

  eventCard(eventName) {
    return this.page.getByRole('article').filter({
      has: this.page.getByRole('heading', { name: eventName, exact: true }),
    });
  }

  async clickBrowseEvents() {
    await expect(this.browseEventsLink).toBeVisible();
    await this.browseEventsLink.click();
  }

  async verifyLoaded() {
    await expect(this.page).toHaveURL(/\/events$/);
    await expect(this.heading).toBeVisible();
  }

  async openEvent(eventName) {
    await this.eventCard(eventName).getByRole('link', { name: 'Book Now' }).click();
  }
}

module.exports = { EventsPage };
