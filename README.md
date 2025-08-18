# App Automation Test

End-to-end tests for the demo web app using **Playwright** + **TypeScript**, with **Page Object Model (POM)** and **Docker** support.

---

## Prerequisites
- [Git](https://git-scm.com/)
- [Docker](https://www.docker.com/)
- [Node.js 18+](https://nodejs.org/) (only required if running locally)

---

## Getting Started

### 1. Clone this repository

git clone https://github.com/Kup87/home-test
cd home-test

### 2. Set up environment variables

This project uses environment variables for login credentials.
Copy .env.example into a new file named .env
Fill in the values with credentials provided in: https://github.com/automationapptest/home-test

### 3. Pull the demo web app image

docker pull automaticbytes/demo-app

### 4. Run the tests inside Docker

npm run test:docker

This will:

* Start the demo app on port **3100**
* Run all Playwright tests in a clean Docker container
* Stop containers when finished

### 5. View the test report

npm run report:docker

---

## Running Locally (optional)

1. Install dependencies: 

npm ci

2. Run the demo app manually:

docker run -p 3100:3100 automaticbytes/demo-app

3. In another terminal, run tests:

npm test

1. Headed mode (to debug visually):

npm run test:headed

2. Open the latest HTML report:

npx playwright show-report

---

## Scripts

* `npm test` → Run all tests locally (headless)
* `npm run test:headed` → Run tests locally in headed mode
* `npm run test:docker` → Run tests inside Docker (recommended)
* `npm run report:docker` → Open the latest Playwright HTML report

---

## Project Highlights

* **Playwright + TypeScript** for automation
* **Page Object Model (POM)** structure (`pages/` folder)
* **Cross-browser & mobile support** via Playwright projects
* **Dockerized environment** for reproducible runs
* **.env management** (with `.gitignore` and `dotenv` to avoid committing secrets)

---
