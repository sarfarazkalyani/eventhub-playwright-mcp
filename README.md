# EventHub Playwright MCP

[![Playwright Tests](https://github.com/sarfarazkalyani/eventhub-playwright-mcp/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/sarfarazkalyani/eventhub-playwright-mcp/actions/workflows/playwright.yml)

[View Playwright report](https://sarfarazkalyani.github.io/eventhub-playwright-mcp/)

A Playwright JavaScript end-to-end test for the EventHub practice app. The test signs in, books three tickets for **Hollywood Monsoon Night — Los Angeles**, verifies the event and ticket count, cancels the booking it created, and signs out.

## Run locally

Use Node.js LTS, npm, and a dedicated EventHub test account. The event must have at least three tickets available.

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

Fill in `EVENTHUB_EMAIL` and `EVENTHUB_PASSWORD` in your local `.env` file.

```powershell
npx playwright test tests/event-booking.spec.js
```

To view the local HTML report, run `npx playwright show-report`.

## Project structure

| File or folder | Purpose |
| --- | --- |
| [manual-test-case.md](manual-test-case.md) | Preconditions, attendee data, manual steps, and expected results. |
| [prompt.md](prompt.md) | Instructions for live locator discovery and test generation. |
| [pages/](pages/) | Page objects for sign-in, event browsing, booking, and booking management. |
| [tests/event-booking.spec.js](tests/event-booking.spec.js) | The booking scenario and its expected values. |
| [playwright.config.js](playwright.config.js) | Chromium settings, local credential loading, and reporting. |

## From manual test to automation

The coding agent used Playwright MCP to walk through the manual scenario and verify locators in the live browser. The spec passes inputs and expected values to page objects, which own the locators, actions, and locator-based assertions. The test captures the booking reference at runtime. After cancellation, it waits for My Bookings to render and checks that the exact reference is absent.

The final spec passed **10 consecutive local Chromium runs** in Copilot's verification: five headed and five headless, with one worker and zero retries.
