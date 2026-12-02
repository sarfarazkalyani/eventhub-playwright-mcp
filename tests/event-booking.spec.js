// @ts-check

const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { EventsPage } = require('../pages/events.page');
const { BookingPage } = require('../pages/booking.page');
const { BookingsPage } = require('../pages/bookings.page');

test('book, verify, and cancel three EventHub tickets', async ({ page }) => {
  const missing = [];
  if (!process.env.EVENTHUB_EMAIL) missing.push('EVENTHUB_EMAIL');
  if (!process.env.EVENTHUB_PASSWORD) missing.push('EVENTHUB_PASSWORD');
  if (missing.length) {
    throw new Error(`Missing required environment variable(s): ${missing.join(', ')}`);
  }

  const eventName = 'Hollywood Monsoon Night — Los Angeles';
  const quantity = 3;
  const attendee = {
    fullName: 'Alex Mason',
    email: 'alex.mason@example.com',
    phone: '5984785236',
  };

  const login = new LoginPage(page);
  const events = new EventsPage(page);
  const booking = new BookingPage(page);
  const bookings = new BookingsPage(page);

  await login.open();
  await login.signInWith(process.env.EVENTHUB_EMAIL, process.env.EVENTHUB_PASSWORD);
  await login.verifySignedIn();

  await events.clickBrowseEvents();
  await events.verifyLoaded();
  await events.openEvent(eventName);

  await booking.verifyBookingForm(eventName);
  await booking.confirmBooking(attendee, quantity);
  const reference = await booking.verifyAndCaptureConfirmation(eventName, quantity);

  await booking.viewMyBookings();
  await bookings.verifyLoaded();
  await bookings.verifyBooking(reference, eventName, quantity);
  await bookings.openDetails(reference);
  await bookings.verifyDetails(reference, eventName, quantity);
  await bookings.cancelFromDetails(reference);
  await bookings.verifyCancelledAndGone(reference);
  await bookings.logout();

  await login.verifyLoginPage();
});
