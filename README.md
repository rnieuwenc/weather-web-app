# Weather Glow

A simple local weather web app that shows the current weather and a colorful 7-day forecast.

## Features
- Search by city name
- Current weather with bright themed visuals
- 7-day forecast cards with weather icons and temperature ranges
- Uses the free Open-Meteo API (no API key required)

## Run locally

### Option 1: Open directly
Open `index.html` in your browser.

### Option 2: Use a local HTTP server
If you have Python installed:

```bash
cd weather-web-app
python -m http.server 8000
```

Then open `http://localhost:8000`.

### Option 3: Use VS Code Live Server
Install the Live Server extension, then open the folder and click "Go Live." 

## Notes
- The app uses Open-Meteo geocoding and forecast endpoints.
- Search any city name like `London`, `Tokyo`, or `San Francisco`.
