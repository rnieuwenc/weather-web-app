const form = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const statusEl = document.getElementById('status');
const currentPanel = document.getElementById('current-weather');
const forecastPanel = document.getElementById('forecast');
const currentLocation = document.getElementById('current-location');
const currentTemp = document.getElementById('current-temp');
const currentDescription = document.getElementById('current-description');
const currentDetails = document.getElementById('current-details');
const currentIcon = document.getElementById('current-icon');
const forecastGrid = document.getElementById('forecast-grid');

const weatherCodeMap = {
  0: { icon: '☀️', label: 'Clear', style: 'weather-sunny' },
  1: { icon: '🌤️', label: 'Mainly clear', style: 'weather-sunny' },
  2: { icon: '⛅', label: 'Partly cloudy', style: 'weather-cloudy' },
  3: { icon: '☁️', label: 'Cloudy', style: 'weather-cloudy' },
  45: { icon: '🌫️', label: 'Fog', style: 'weather-fog' },
  48: { icon: '🌫️', label: 'Depositing rime fog', style: 'weather-fog' },
  51: { icon: '🌦️', label: 'Light drizzle', style: 'weather-rain' },
  53: { icon: '🌧️', label: 'Moderate drizzle', style: 'weather-rain' },
  55: { icon: '🌧️', label: 'Dense drizzle', style: 'weather-rain' },
  56: { icon: '🌧️', label: 'Freezing drizzle', style: 'weather-rain' },
  57: { icon: '🌧️', label: 'Heavy freezing drizzle', style: 'weather-rain' },
  61: { icon: '🌦️', label: 'Slight rain', style: 'weather-rain' },
  63: { icon: '🌧️', label: 'Moderate rain', style: 'weather-rain' },
  65: { icon: '🌧️', label: 'Heavy rain', style: 'weather-rain' },
  66: { icon: '🌧️', label: 'Freezing rain', style: 'weather-rain' },
  67: { icon: '🌧️', label: 'Heavy freezing rain', style: 'weather-rain' },
  71: { icon: '❄️', label: 'Snow fall', style: 'weather-snow' },
  73: { icon: '❄️', label: 'Snow grains', style: 'weather-snow' },
  75: { icon: '❄️', label: 'Heavy snow', style: 'weather-snow' },
  77: { icon: '🌨️', label: 'Snow grains', style: 'weather-snow' },
  80: { icon: '🌧️', label: 'Rain showers', style: 'weather-rain' },
  81: { icon: '🌧️', label: 'Heavy showers', style: 'weather-rain' },
  82: { icon: '⛈️', label: 'Violent showers', style: 'weather-storm' },
  85: { icon: '🌨️', label: 'Snow showers', style: 'weather-snow' },
  86: { icon: '⛷️', label: 'Heavy snow showers', style: 'weather-snow' },
  95: { icon: '⛈️', label: 'Thunderstorm', style: 'weather-storm' },
  96: { icon: '⛈️', label: 'Thunderstorm with hail', style: 'weather-storm' },
  99: { icon: '🌩️', label: 'Thunderstorm with hail', style: 'weather-storm' }
};

form.addEventListener('submit', event => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) {
    setStatus('Please enter a city name.');
    return;
  }
  loadWeather(city);
});

async function loadWeather(city) {
  setStatus('Looking up location...');
  currentPanel.classList.add('hidden');
  forecastPanel.classList.add('hidden');

  try {
    const locationData = await fetchGeo(city);
    if (!locationData) {
      setStatus('Could not find that city. Try another one.');
      return;
    }

    setStatus('Fetching weather...');
    const weatherData = await fetchWeather(locationData.latitude, locationData.longitude);
    displayWeather(locationData, weatherData);
    setStatus('');
  } catch (error) {
    console.error(error);
    setStatus('Unable to load weather. Check your connection and try again.');
  }
}

async function fetchGeo(city) {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
  const data = await response.json();
  return data.results ? data.results[0] : null;
}

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`;
  const response = await fetch(url);
  return await response.json();
}

function displayWeather(location, weatherData) {
  const current = weatherData.current_weather;
  const daily = weatherData.daily;
  const codeInfo = weatherCodeMap[current.weathercode] || weatherCodeMap[3];

  currentLocation.textContent = `${location.name}, ${location.country}`;
  currentTemp.textContent = `${Math.round(current.temperature)}°C`;
  currentDescription.textContent = codeInfo.label;
  currentDetails.textContent = `Wind ${Math.round(current.windspeed)} km/h · ${current.temperature.toFixed(1)}°C`;
  currentIcon.textContent = codeInfo.icon;
  currentIcon.className = `current-icon ${codeInfo.style}`;

  forecastGrid.innerHTML = '';
  daily.time.forEach((day, index) => {
    const dayCode = daily.weathercode[index];
    const dayInfo = weatherCodeMap[dayCode] || weatherCodeMap[3];
    const max = Math.round(daily.temperature_2m_max[index]);
    const min = Math.round(daily.temperature_2m_min[index]);
    const weekday = new Date(day).toLocaleDateString([], { weekday: 'short' });

    const card = document.createElement('div');
    card.className = `forecast-card ${dayInfo.style}`;
    card.innerHTML = `
      <span>${weekday}</span>
      <div class="forecast-emoji">${dayInfo.icon}</div>
      <div>${dayInfo.label}</div>
      <div><strong>${max}°</strong> / ${min}°</div>
    `;
    forecastGrid.appendChild(card);
  });

  currentPanel.classList.remove('hidden');
  forecastPanel.classList.remove('hidden');
}

function setStatus(message) {
  statusEl.textContent = message;
}
