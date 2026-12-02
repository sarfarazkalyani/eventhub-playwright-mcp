const { expect } = require('@playwright/test');

class BookingsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'My Bookings', exact: true });
    this.emptyStateHeading = page.getByRole('heading', { name: 'No bookings yet', exact: true });
    this.bookingEventHeadings = page
      .locator('main')
      .getByRole('heading', { level: 3 })
      .filter({ hasNotText: 'No bookings yet' });
  }

  bookingCard(reference) {
    return this.page
      .getByText(reference, { exact: true })
      .locator('xpath=ancestor::*[.//button[normalize-space(.)="View Details"]][1]');
  }

  async verifyLoaded() {
    await expect(this.page).toHaveURL(/\/bookings$/);
    await expect(this.heading).toBeVisible();
  }

  async verifyBooking(reference, eventName, quantity) {
    const card = this.bookingCard(reference);
    await expect(card).toBeVisible();
    await expect(card).toContainText(reference);
    await expect(card).toContainText(eventName);
    await expect(card).toContainText(`${quantity} tickets`);
    await expect(card).toContainText('confirmed');
  }

  async openDetails(reference) {
    await this.bookingCard(reference).getByRole('button', { name: 'View Details', exact: true }).click();
  }

  async verifyDetails(reference, eventName, quantity) {
    await expect(this.page).toHaveURL(/\/bookings\/\d+$/);
    await expect(this.page.getByText(reference, { exact: true }).first()).toBeVisible();
    await expect(this.page.getByText(eventName, { exact: true }).first()).toBeVisible();
    await expect(this.page.getByText(String(quantity), { exact: true }).first()).toBeVisible();
  }

  async cancelFromDetails(reference) {
    await this.page.getByRole('button', { name: 'Cancel Booking', exact: true }).click();
    const dialog = this.page.getByRole('dialog', { name: 'Cancel this booking?' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(reference);
    await dialog.getByRole('button', { name: 'Yes, cancel it', exact: true }).click();
  }

  async verifyCancelledAndGone(reference) {
    await expect(this.page).toHaveURL(/\/bookings$/);
    await expect(this.heading).toBeVisible();
    await expect(this.emptyStateHeading.or(this.bookingEventHeadings.first())).toBeVisible();
    await expect(this.page.getByText(reference, { exact: true })).toHaveCount(0);
  }

  async logout() {
    await this.page.getByRole('button', { name: 'Logout', exact: true }).click();
  }
}

module.exports = { BookingsPage };
