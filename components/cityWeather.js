"use client";

import axios from "axios";
import Image from "next/image";
import { useState } from "react";

function CityWeather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [error, setError] = useState(null);

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name.");
      return;
    }
    try {
      const [weatherReponse, forecastResponse] = await Promise.all([
        axios.get(
          `https://backend-weather-app-1-vdev.onrender.com/api/weather?city=${city}`
        ),
        axios.get(
          `https://backend-weather-app-1-vdev.onrender.com/api/forecast?city=${city}`
        ),
      ]);

      setWeatherData(weatherReponse.data);
      setForecastData(forecastResponse.data);
      setError(null);
    } catch (err) {
      setError("Error getting weather data.");
      setWeatherData(null);
      setForecastData(null);
    }
  };

  const handleKeyEnter = (e) => {
    if (e.key === "Enter") {
      getWeather();
    }
  };

  return (
    <div className="min-h-[98vh] w-full  text-white flex flex-col items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-8 p-8 rounded-3xl bg-neutral-900 shadow-lg backdrop-blur-md">
        <h1 className="text-4xl font-bold text-orange-400">Weather Forecast</h1>

        <input
          type="text"
          onKeyDown={handleKeyEnter}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city, country, name..."
          className="w-full bg-black/20 text-white py-3 px-6 rounded-full border border-cyan-400 focus:outline-none focus:border-orange-400 transition-all duration-300"
        />

        <button
          className="cursor-pointer bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-200 transition-all duration-300 ease-in-out py-3 px-8 rounded-full font-semibold text-white shadow-md hover:shadow-lg"
          onClick={getWeather}
        >
          Get Weather
        </button>

        {error && <p className="text-red-400 font-semibold">{error}</p>}

        {weatherData && (
          <div className="flex flex-col items-center gap-4 mt-6">
            <p className="text-xl font-semibold">
              Temperature: {weatherData.main.temp}°C
            </p>
            <p className="text-lg">
              Description: {weatherData.weather[0].description}
            </p>
            <Image
              src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`}
              alt={weatherData.weather[0].description}
              width={100}
              height={100}
              className="rounded-full shadow-lg"
            />
          </div>
        )}

        {forecastData && (
          <div className="flex flex-col items-center gap-6 mt-8">
            <h3 className="text-2xl font-bold ">Forecast for next hours:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {forecastData.list.slice(0, 5).map((forecast, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-black/30 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105"
                >
                  <Image
                    src={`http://openweathermap.org/img/wn/${forecast.weather[0].icon}.png`}
                    alt={forecast.weather[0].description}
                    width={50}
                    height={50}
                    className="rounded-full shadow-md"
                  />
                  <p className="text-sm">
                    Date: {new Date(forecast.dt * 1000).toLocaleDateString()}
                  </p>
                  <p className="text-lg font-semibold">
                    Temp: {forecast.main.temp}°C
                  </p>
                  <p className="text-sm">{forecast.weather[0].description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CityWeather;
