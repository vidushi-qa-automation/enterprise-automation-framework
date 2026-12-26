# Enterprise Automation Framework

A portfolio framework starter using **Playwright + TypeScript** for UI and API checks. It is designed as a small, readable example that can be extended with fixtures, test data, reporting and CI.

> This is an independent learning project. Tests use public demo endpoints and do not access employer systems or confidential data.

## What is included

- Playwright Test configuration for Chromium.
- UI examples against the public Playwright TodoMVC demo.
- API examples against JSONPlaceholder.
- Assertions for response status and key response fields.
- Separate UI and API test files.
- GitHub Actions workflow for continuous execution.

## Prerequisites

- Node.js 20 or later
- npm

## Setup

```bash
npm install
npx playwright install chromium
```

## Run tests

```bash
npm test
npm run test:ui
npm run test:api
npm run report
```

## Project structure

```text
.
├── .github/workflows/playwright.yml
├── tests/
│   ├── api.spec.ts
│   └── ui.spec.ts
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Quality approach

- Prefer user-visible behaviour and meaningful assertions over implementation details.
- Keep UI and API coverage separated for easier diagnosis.
- Use stable locators and explicit expectations.
- Keep test data synthetic and avoid secrets in source control.
- Treat public demo services as examples; availability and behaviour can change.

## CI verification

The GitHub Actions workflow completed successfully on 26 December 2026 after the TodoMVC checkbox locator was made specific. The workflow completed dependency installation, browser installation, UI/API test execution and report upload.

[View the successful GitHub Actions run](https://github.com/vidushi-qa-automation/enterprise-automation-framework/actions/runs/51919328993).

This confirms the tests passed in the GitHub Actions environment. Local execution has not been independently verified here.

## Planned extensions

1. Add environment configuration and typed test data.
2. Add reusable API clients and schema validation.
3. Add authentication fixtures without committing credentials.
4. Add CI report retention and richer diagnostics.
5. Add accessibility checks and controlled test-data setup/cleanup.
