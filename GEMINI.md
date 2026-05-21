# Weather Glow - GEMINI.md

## Project Overview
**Weather Glow** is a lightweight, frontend-only weather application designed for simplicity and visual appeal. It allows users to search for cities and view current weather conditions along with a 7-day forecast.

### Tech Stack
- **HTML5:** Semantic structure.
- **Vanilla CSS:** Modern layout techniques (CSS Grid, Flexbox) and dynamic themes using linear gradients.
- **Vanilla JavaScript (ES6+):** Handle DOM manipulation, event listeners, and API calls.
- **Open-Meteo API:** Used for both geocoding (city search) and weather forecasts. No API key is required.

### Architecture
- **API Integration:** The app uses the `fetch` API to interact with `geocoding-api.open-meteo.com` for location data and `api.open-meteo.com` for weather data.
- **Theming:** Weather conditions are mapped to specific CSS classes (e.g., `.weather-sunny`, `.weather-rain`) that apply gradient backgrounds to current and forecast cards.
- **Responsive Design:** Utilizes media queries to adjust layout for smaller screens.

## Building and Running
The project consists of static files and does not require a build step.

- **Development:**
  - Open `index.html` directly in any modern web browser.
  - Or use a simple HTTP server: `python -m http.server 8000`.
  - Or use VS Code's **Live Server** extension.
- **Testing:** No automated testing framework is currently configured. Manual testing involves searching for various cities and verifying the weather display.

## Development Conventions
- **Modular CSS:** Variables are defined in `:root` for consistent colors and spacing.
- **API Handling:** 
  - Geocoding and Weather fetching are separated into distinct `async` functions (`fetchGeo` and `fetchWeather`).
  - Errors should be handled gracefully with status updates for the user.
- **Naming Conventions:** Standard camelCase for JavaScript variables and kebab-case for CSS classes.
- **Iconography:** Weather icons are represented by emojis, mapped to Open-Meteo weather codes.

## Key Files
- `index.html`: Main application entry point and structure.
- `script.js`: Core logic, API communication, and dynamic rendering.
- `styles.css`: Styling, themes, and layout definitions.
- `README.md`: Basic project introduction and setup instructions.
- `AGENTS.md`: Agent-specific documentation or context.
