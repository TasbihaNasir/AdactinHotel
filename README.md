# Adactin Hotel – Playwright Automation Framework

UI and API test automation for the [Adactin Hotel App](https://adactinhotelapp.com/) using Playwright with JavaScript, Page Object Model, JSON data-driven tests, hooks, Allure reporting, Docker and a Jenkins CI/CD pipeline.

Full project documentation: [docs/Project_Documentation.docx](docs/Project_Documentation.docx)

## Tech stack

| Tool | Purpose |
|---|---|
| Playwright Test 1.64 (JavaScript) | UI and API automation |
| allure-playwright | Allure reporting |
| Docker (`mcr.microsoft.com/playwright:v1.64.1-noble`) | Containerised test run |
| Jenkins (declarative `Jenkinsfile`) | CI/CD pipeline |
| GitHub | Source repository |

## Project structure

```
fixture/testSetup.js      hooks: beforeAll, beforeEach, afterEach, afterAll + auto site open
pages/                    Page Objects (BasePage, Login, SearchHotel, SelectHotel, Booking, Confirmation)
tests/                    UI specs (one file per module) + api.spec.js
tests/alt-api/            extra API suite on a JSON API (excluded from the main run)
testdata/                 JSON test data (UI + API)
utils/                    screenshot.js, waits.js
Dockerfile, .dockerignore Docker image
Jenkinsfile               CI/CD pipeline
```

## Setup

```bash
npm ci
npx playwright install chromium
```

## Run tests locally

```bash
npx playwright test                      # all 20 tests (15 UI + 5 API)
npx playwright test tests/login.spec.js  # one module
npx playwright test --headed             # watch the browser
```

Extra API suite (JSON API with schema checks):

```powershell
$env:ALT_API='1'
npx playwright test tests/alt-api
```

## Reports

```bash
allure generate allure-results --clean -o allure-report
allure open allure-report
npx playwright show-report
```

## Run in Docker

```bash
docker build -t playwright-tests .
docker run --name playwright-tests-run playwright-tests
```

## Run in Jenkins

1. Install plugins: Git, Pipeline, HTML Publisher, Allure.
2. Manage Jenkins → System → Environment variables: `PATH+DOCKER` = Docker Desktop `resources\bin` folder.
3. Manage Jenkins → Tools → Allure Commandline, name `allure`.
4. New Item → Pipeline → *Pipeline script from SCM* → Git → `https://github.com/TasbihaNasir/AdactinHotel.git`, branch `*/main`, script path `Jenkinsfile`.
5. Build Now. The pipeline also polls GitHub every 5 minutes and builds automatically on a new push.

## Known limitation

Adactin is a server-rendered PHP website. It returns HTML, not JSON, so the Adactin API tests validate status codes, headers, response time and the HTML response body. A JSON schema check is not possible for this application; it is demonstrated in the extra suite `tests/alt-api`.
