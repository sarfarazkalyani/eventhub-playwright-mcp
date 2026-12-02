# Playwright MCP prompt for EventHub

Use [manual-test-case.md](manual-test-case.md) as the source for the test steps, attendee data, and expected results.

## Walk through the test

1. Read the `baseURL` from `playwright.config.js` and open it using the Playwright MCP server.
2. Inspect the sign-in page and record the locators for Email, Password, and Sign In. Pause while I enter my test credentials in the browser. Once I reply `continue`, click Sign In.
3. Follow the remaining steps in the manual test case. Capture the locators from the live page for the controls you use and the elements you verify, including the booking reference, ticket quantity, booking status, and cancellation dialog. Report any mismatch between the manual case and the live behavior.
4. Use the booking reference captured during this walkthrough to identify the booking you verify and cancel.

## Generate and run the test

1. Use the observed locators and assertion targets to create a JavaScript spec using `@playwright/test`. Prefer stable locators based on roles and labels where available. Scope repeated controls to the relevant event card or booking card.
2. Make the spec sign in independently using `EVENTHUB_EMAIL` and `EVENTHUB_PASSWORD` from the environment. Keep the actual credentials out of the spec, logs, and walkthrough notes.
3. Capture the booking reference dynamically on each run. Verify that the confirmed booking contains exactly three tickets for the specified event, cancel that booking, and assert the cancellation outcome observed in EventHub.
4. Run the spec with the Playwright test runner and report the command and result. If credentials or another prerequisite are missing, report what blocked verification.
