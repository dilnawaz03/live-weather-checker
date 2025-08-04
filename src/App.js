import React, { useState } from "react";
import "./App.css";

const API_KEY = process.env.REACT_APP_WEATHER_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod === 200) {
        setWeather(data);
        setError("");
      } else {
        setWeather(null);
        setError("City not found");
      }
    } catch (err) {
      setError("Failed to fetch data");
      setWeather(null);
    }
  };

  const getLocalTime = (utcSeconds, timezoneOffsetInSeconds) => {
    const localTimestamp = (utcSeconds + timezoneOffsetInSeconds) * 1000;
    const localDate = new Date(localTimestamp);
    return localDate.toLocaleString("en-IN", {
      timeZone: "UTC",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="app">
      <h1>🌤️ Weather App</h1>
      <div className="input-group">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>🌡 Temp: {weather.main.temp}°C</p>
          <p>🌬 Wind: {weather.wind.speed} m/s</p>
          <p>☁️ Condition: {weather.weather[0].description}</p>
          <p>🕒 Local Time: {getLocalTime(weather.dt, weather.timezone)}</p>
        </div>
      )}
    </div>
  );
}

export default App;
