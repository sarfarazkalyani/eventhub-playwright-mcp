# Playwright MCP prompt for EventHub

Use [manual-test-case.md](manual-test-case.md) as the source for the test steps, attendee data, and expected results.

## Walk through the test

1. Read the `baseURL` from `playwright.config.js` and open it using the Playwright MCP server.
2. Inspect the sign-in page and record the locators for Email, Password, and Sign In. Pause while I enter my test credentials in the browser. Once I reply `continue`, click Sign In.
3. Follow the remaining steps in the manual test case. Capture the locators from the live page for the controls you use and the elements you verify, including the booking reference, ticket quantity, booking status, and cancellation dialog. Report any mismatch between the manual case and the live behavior.
4. Use the booking reference captured during this walkthrough to identify the booking you verify and cancel.

## Page Object Model (POM) rules

- Use the Page Object Model for all Playwright tests in this project. Create page object classes under `pages/` for the screens in the flow. Keep every locator inside its page object class. Store reusable locators as properties, and build locators that need a runtime value inside class methods. Prefer stable roles and labels observed in the live walkthrough, and scope repeated controls to the matching event or booking card.
- Use methods to perform actions with those locators. Pass test data from the spec as method arguments when an action needs it.
- Export each page object class. In the spec, import the classes, instantiate them with Playwright's `page` fixture, and call their methods for actions such as signing in.
- For any check that needs a locator, keep both the locator and Playwright's retrying assertion inside the page object class. Call the corresponding verification method from the spec and pass expected values such as the event name, booking reference, and ticket quantity.

## Generate and run the test

1. Implement the scenario in `tests/event-booking.spec.js` using `@playwright/test`, the verified live locators, and the Page Object Model rules above.
2. Capture the booking reference dynamically on each run. Verify the specified event and exactly three tickets for that reference, cancel the same booking, and assert the cancellation outcome observed in EventHub.
3. Configure Playwright to load the project's local `.env` if present. Read `EVENTHUB_EMAIL` and `EVENTHUB_PASSWORD` from `process.env` so CI can supply the same variables. Sign in independently during the automated run. If a variable is missing, report its name. Keep credential values out of the code, logs, and walkthrough notes.
4. Run `npx playwright test tests/event-booking.spec.js` and report the result. If a prerequisite blocks the run, report what is missing.
