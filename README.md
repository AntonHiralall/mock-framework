# mock-framework

A **small Playwright + TypeScript** suite used for practice and technical assessments. It runs **browser UI checks** against the public [Sauce Demo](https://sauce-demo.myshopify.com/) store and **HTTP API checks** against the public [Petstore OpenAPI](https://petstore3.swagger.io/) service—**one repo, one runner**, no separate API client library.

If you’re new here: clone the repo, run the commands in [Quick start](#quick-start), then open `tests/ui/` or `tests/api/` and read a spec file top to bottom; each test is short and meant to read like a user story.

---

## Quick start

```bash
git clone <repository-url>
cd mock-framework
npm install
npm run install:browsers   # Chromium (required for UI + mobile projects)
npm test                   # runs everything
```

After a run, open the HTML report if you need details:

```bash
npx playwright show-report
```

---

## What runs when

| Command | What it does |
|--------|----------------|
| `npm test` | All UI tests on **desktop** and **mobile**, plus all **API** tests |
| `npm run test:ui` | UI only (each spec runs twice: desktop + mobile) |
| `npm run test:api` | API only (no browser window) |
| `npm run test:headed` | Same as `npm test` but with a visible browser (handy while writing UI tests) |

**UI vs API:** Files under `tests/ui/**/*.spec.ts` are picked up only by the **chromium-desktop** and **chromium-mobile** projects. Files under `tests/api/**/*.spec.ts` run only in the **api** project, so HTTP tests are **not** duplicated across viewports.

---

## Repo layout

| Path | Purpose |
|------|--------|
| [`playwright.config.ts`](playwright.config.ts) | Projects, timeouts, `baseURL`, device presets |
| [`tsconfig.json`](tsconfig.json) | TypeScript settings for specs and config |
| `tests/ui/` | Browser tests (Sauce Demo); use `page`, locators, `expect` |
| `tests/api/` | HTTP tests (Petstore); use the `request` fixture and relative paths |

Add a new file named `*.spec.ts` in the right folder and Playwright will discover it.

---

## Writing tests (team conventions)

- **Structure:** Prefer **Arrange → Act → Assert** in order; one main idea per test.
- **Names:** Describe behaviour (e.g. `search with nonsense query shows no results`), not implementation (`test1`, `gotoHome`).
- **UI locators:** Prefer **roles and accessible names** (`getByRole`, `getByText`). Avoid long, fragile CSS chains unless there is no alternative.
- **Waits:** Do **not** use fixed `waitForTimeout`. Rely on Playwright auto-wait and assertions such as `expect(locator).toBeVisible()`.
- **Independence:** Tests should not depend on run order or shared mutable data.

---

## Configuration and environments

Defaults are in [`playwright.config.ts`](playwright.config.ts). Override URLs **without editing tests**:

| Variable | Default | Used for |
|----------|---------|----------|
| `UI_BASE_URL` | `https://sauce-demo.myshopify.com` | UI `page.goto('/')`–style navigation |
| `PETSTORE_API_BASE_URL` | `https://petstore3.swagger.io/api/v3` | API `request.get('pet/1')`–style calls |

**Petstore paths:** The config normalises the API base so it always ends with `/`. That way relative paths like `pet/1` resolve to `.../api/v3/pet/1` instead of the wrong host path.

**Examples (PowerShell):**

```powershell
$env:UI_BASE_URL = "https://sauce-demo.myshopify.com"; npm test
$env:PETSTORE_API_BASE_URL = "https://petstore3.swagger.io/api/v3"; npm run test:api
```

**CI:** When `CI` is set, the config enables `forbidOnly` and adjusts retries/workers—see `playwright.config.ts`.

---

## Mobile vs desktop

- **Desktop** uses a standard Chrome desktop viewport.
- **Mobile** uses the **iPhone 13** device profile (viewport, touch, user agent) but still runs through **Chromium**, so `install:browsers` only needs Chromium—not WebKit.

---

## Debugging and docs

| Need | Command / link |
|------|----------------|
| Interactive UI mode | `npx playwright test --ui` |
| One failing test | `npx playwright test path/to/file.spec.ts` |
| Official Playwright docs | [playwright.dev](https://playwright.dev/docs/intro) |
| Typecheck only | `npx tsc --noEmit` |

---

## Outputs (gitignored)

- `playwright-report/` — last HTML report  
- `test-results/` — traces, screenshots, attachments on failure (when configured)
