# Manual test case: Book, verify, and cancel three event tickets

## Preconditions

- An active, dedicated EventHub test account exists.
- Hollywood Monsoon Night — Los Angeles is available to book with at least three tickets.

## Test data

| Field | Value |
| --- | --- |
| Attendee full name | Alex Mason |
| Attendee email | alex.mason@example.com |
| Attendee phone | 5984785236 |

## Steps

1. Open EventHub and sign in with the dedicated test account.  
   **Expected result** — The Browse Events link is visible.
2. Click Browse Events.  
   **Expected result** — The Events page loads at `/events` and displays the Events heading if one is present.
3. Find the card for Hollywood Monsoon Night — Los Angeles and click Book Now within that card.  
   **Expected result** — The booking form opens for that event.
4. Set the ticket quantity to 3. If the quantity starts at 1, click the plus button twice.  
   **Expected result** — The ticket quantity displays 3.
5. Fill in the attendee fields using the test data and click Confirm Booking.  
   **Expected result** — The Booking Confirmed heading and a booking reference are visible.
6. Record the booking reference displayed on the confirmation page, then click View My Bookings.  
   **Expected result** — The card for that reference shows the Confirmed status.
7. Click View Details within the card for the recorded booking reference.  
   **Expected result** — The booking details page identifies the same booking reference. Verify that the booking is for Hollywood Monsoon Night — Los Angeles and contains exactly 3 tickets. If the event name or ticket quantity is shown on the confirmation page, verify it there before leaving in step 6.
8. Click Cancel Booking on the booking details page.  
   **Expected result** — The cancellation dialog is visible and shows the recorded booking reference.
9. In the dialog, click Yes, cancel it.  
   **Expected result** — My Bookings finishes loading at `/bookings`. Verify that the card for the recorded reference is gone. If EventHub keeps cancelled bookings visible, verify that the card for that reference shows Cancelled.
10. Click Logout.  
    **Expected result** — The login page loads at `/login` and the sign-in form is visible.
