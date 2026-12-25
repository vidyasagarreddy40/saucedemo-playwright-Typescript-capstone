# Capstone 1 — SauceDemo Playwright TypeScript Automation

Standalone Playwright TypeScript automation project covering the 5 SauceDemo E2E scenarios.

## Setup
```bash
npm install
npx playwright install chromium
```

## Run Tests
- **Headless (default):**
  ```bash
  npx playwright test --project=chromium
  ```
  Runs Chromium in the background without opening a visible browser window. Faster and ideal for CI pipelines.

- **Headed:**
  ```bash
  npx playwright test --project=chromium --headed
  ```
  Opens a visible Chromium window so you can watch test execution live for debugging and demos.

## Inspect Evidence
- **HTML Report (with screenshots & videos on failure):**
  ```bash
  npm run report
  ```
- **Trace Viewer (on failure):**
  ```bash
  npx playwright show-trace test-results/<failed-folder>/trace.zip
  ```

## Type Check
```bash
npm run typecheck
```
