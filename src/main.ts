import {
  displayLocation,
  displayWeatherData,
  getCurrentWeather,
  getLocation,
  updateBackground,
} from "./utils";

// src/main.ts
const form = document.getElementById("weather-form") as HTMLFormElement;

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const locationInput = document.getElementById("location") as HTMLInputElement;
  const locationName = locationInput.value;
  locationInput.value = "";

  try {
    const locationResponse = await getLocation(locationName);

    if (!locationResponse.results || locationResponse.results.length === 0) {
      throw new Error("Location not found");
    }

    const location = locationResponse.results[0];

    displayLocation(location);

    const weatherResponse = await getCurrentWeather(location);

    displayWeatherData(weatherResponse);

    const weatherCode = weatherResponse.current_weather.weathercode;
    const isDay = weatherResponse.current_weather.is_day;

    updateBackground(weatherCode, isDay);
  } catch (error) {
    console.error("Error getting weather data:", error);
  }
});
