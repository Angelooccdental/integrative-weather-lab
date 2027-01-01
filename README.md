# Integrative Weather Lab

**Student Name:** Occidental Angelo C.  
**Section:** E020  
**Professor:** Riegil Von Rabago  
**Date:** December 31, 2026

A lightweight browser-based weather dashboard that requests current weather data from the Open-Meteo REST API and displays temperature and wind speed for a selected city.

## Files
- `index.html` — page structure and city selector
- `style.css` — presentation and layout
- `app.js` — asynchronous API request, JSON parsing, and error handling

## Run locally
1. Open this folder in Visual Studio Code.
2. Install/enable Prettier, ESLint, and Live Server.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Select a city and click **Fetch Weather**.

## Git workflow
Run these commands in the VS Code terminal from this project folder:

```bash
git init
git branch -M main
git add README.md
git commit -m "chore: initialize repository with README"
```

Create a public GitHub repository named `integrative-weather-lab`, then connect and push it (replace the URL with your repository URL):

```bash
git remote add origin https://github.com/YOUR-USERNAME/integrative-weather-lab.git
git push -u origin main
git checkout -b feat/weather-api-integration
git add index.html app.js style.css
git commit -m "feat: implement REST API weather fetch and error handling"
git push -u origin feat/weather-api-integration
```

Open a Pull Request from `feat/weather-api-integration` into `main`. Review the Files Changed tab, merge the PR, and delete the feature branch. Then add the post-lab answers below directly to `main`, commit, and push.

## Verification test
Temporarily change `/v1/forecast` in `app.js` to `/v1/invalid-endpoint`, reload the page, and click **Fetch Weather**. The output should show an error containing the HTTP status (normally 404). Take a screenshot of this visible error for the report. Restore `/v1/forecast` afterward and verify that live weather data loads.

## Post-Lab Analysis

### 1. Control Flow Analysis
The browser's `fetch()` function is a Web API, specifically an API, because it provides a defined interface for making HTTP requests; the application calls it and handles the returned Promise. Open-Meteo is also an API because it exposes weather data through HTTP endpoints and JSON responses; the client initiates each request. CSS is a styling language/technology, not a library or framework by itself. If a CSS library such as Bootstrap were used, it would provide reusable styles/components, while a framework generally supplies a broader application structure and conventions. In this activity, the browser and the client code control when requests are made; Open-Meteo responds to each request rather than controlling the application's execution flow.

### 2. Statelessness in REST
The Open-Meteo GET request is stateless because each request contains the information needed by the service to process it, and the server does not need to retain the client's previous request state. The client must include the required query parameters in every request, particularly the latitude and longitude, along with the requested endpoint/resource and any required parameters. Here, the request includes `latitude`, `longitude`, and `current_weather=true`.

### 3. Version Control Hygiene
A dedicated feature branch isolates unfinished work from the stable `main` branch. A Pull Request allows other developers to inspect the changes, discuss problems, and run checks before integration. This reduces the risk of introducing broken code directly into `main`, makes changes easier to track and review, and provides a clear record of what was merged. It also helps multiple developers work on separate features with fewer conflicts.

## Submission checklist
- [ ] Public GitHub repository URL
- [ ] Screenshot of the working weather dashboard
- [ ] Screenshot showing the HTTP error test
- [ ] Screenshot/evidence of the merged Pull Request
- [ ] Short lab report PDF containing the screenshots
## Feature Branch Development

Weather API integration was developed in the
feat/weather-api-integration branch.

The application uses the Open-Meteo API to retrieve
weather information asynchronously.