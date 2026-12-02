const { expect } = require('@playwright/test');

class BookingPage {
  constructor(page) {
    this.page = page;
    this.eventHeading = page.getByRole('heading', { level: 1 });
    this.bookingHeading = page.getByRole('heading', { name: 'Book Tickets', exact: true });
    this.plus = page.getByRole('button', { name: '+', exact: true });
    this.fullName = page.getByRole('textbox', { name: 'Full Name*', exact: true });
    this.attendeeEmail = page.getByRole('textbox', { name: 'Email*', exact: true });
    this.phone = page.getByRole('textbox', { name: 'Phone Number*', exact: true });
    this.confirm = page.getByRole('button', { name: 'Confirm Booking', exact: true });
    this.confirmationHeading = page.getByRole('heading', { name: /^Booking Confirmed!/ });
    this.bookingReference = page.getByText('Booking Ref').locator('..').getByText(/^[A-Z]-[A-Z0-9]+$/);
    this.confirmedTickets = page.getByText('Tickets').locator('..').getByText(/^\d+$/);
    this.viewMyBookingsButton = page.getByRole('button', { name: 'View My Bookings', exact: true });
  }

  async verifyBookingForm(eventName) {
    await expect(this.page).toHaveURL(/\/events\/\d+$/);
    await expect(this.eventHeading).toHaveText(eventName);
    await expect(this.bookingHeading).toBeVisible();
    await expect(this.confirm).toBeVisible();
  }

  async setQuantity(quantity) {
    await expect(this.confirm).toBeVisible();
    for (let i = 1; i < quantity; i += 1) {
      await this.plus.click();
    }
  }

  async fillAttendee(attendee) {
    await this.fullName.fill(attendee.fullName);
    await this.attendeeEmail.fill(attendee.email);
    await this.phone.fill(attendee.phone);
  }

  async confirmBooking(attendee, quantity) {
    await this.setQuantity(quantity);
    await this.fillAttendee(attendee);
    await this.confirm.click();
  }

  async verifyAndCaptureConfirmation(eventName, quantity) {
    await expect(this.eventHeading).toHaveText(eventName);
    await expect(this.confirmationHeading).toBeVisible();
    await expect(this.confirmedTickets).toHaveText(String(quantity));
    const reference = await this.bookingReference.textContent();
    if (!reference) {
      throw new Error('Booking reference was not captured.');
    }
    return reference.trim();
  }

  async viewMyBookings() {
    await this.viewMyBookingsButton.click();
  }
}

module.exports = { BookingPage };
