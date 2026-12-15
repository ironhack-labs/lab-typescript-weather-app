// src/utils.ts

import axios from "axios";
import { LocationResponse, Location, WeatherResponse } from "./types";

export function getLocation(locationName: string): Promise<LocationResponse> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${locationName}&count=1`;
  return axios.get(url).then((response) => response.data);
}

export async function getCurrentWeather(
  locationDetails: Location,
): Promise<WeatherResponse> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${locationDetails.latitude}&longitude=${locationDetails.longitude}&current_weather=true&models=icon_global`;

  try {
    const response = await axios.get<WeatherResponse>(url);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch weather data:", error);
    throw error;
  }
}

export function displayLocation(locationDetails: Location): void {
  const locationNameHtmlElm = document.getElementById(
    "location-name",
  ) as HTMLElement;
  locationNameHtmlElm.innerText = locationDetails.name;

  const countryHtmlElm = document.getElementById("country") as HTMLElement;
  countryHtmlElm.innerText = locationDetails.country;
}

export function displayWeatherData(obj: WeatherResponse): void {
  const temperatureHtmlElm = document.getElementById(
    "temperature",
  ) as HTMLElement;
  const temp = obj.current_weather.temperature;
  const tempUnits = obj.current_weather_units.temperature;
  temperatureHtmlElm.innerText = `Temperature: ${temp} ${tempUnits}`;

  const windspeedHtmlElm = document.getElementById("windspeed") as HTMLElement;
  const windspeed = obj.current_weather.windspeed;
  const windspeedUnits = obj.current_weather_units.windspeed;
  windspeedHtmlElm.innerText = `Wind speed: ${windspeed} ${windspeedUnits}`;

  const winddirectionHtmlElm = document.getElementById(
    "winddirection",
  ) as HTMLElement;
  const winddirection = obj.current_weather.winddirection;
  const winddirectionUnits = obj.current_weather_units.winddirection;
  winddirectionHtmlElm.innerText = `Wind direction: ${winddirection} ${winddirectionUnits}`;
}

export function updateBackground(weatherCode: number, isDay: number): void {
  const firstChar = weatherCode.toString()[0];

  if (firstChar === "0" || firstChar === "1") {
    if (isDay === 0) {
      document.body.className = "sunny-night";
    } else if (isDay === 1) {
      document.body.className = "sunny";
    }
  } else if (firstChar === "2") {
    if (isDay === 0) {
      document.body.className = "partly-cloudy-night";
    } else if (isDay === 1) {
      document.body.className = "partly-cloudy";
    }
  }

  switch (firstChar) {
    case "3":
      document.body.className = "cloudy";
      break;
    case "4":
      document.body.className = "foggy";
      break;
    case "5":
      document.body.className = "drizzle";
      break;
    case "6":
      document.body.className = "rain";
      break;
    case "7":
      document.body.className = "snow";
      break;
    case "8":
      document.body.className = "showers";
      break;
    case "9":
      document.body.className = "thunderstorm";
      break;
  }
}
