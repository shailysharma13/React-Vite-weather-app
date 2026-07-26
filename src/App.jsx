import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async () => {
    if (!city.trim()) {
      alert("Please enter city");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await axios.get(
        `https://wttr.in/${city}?format=j1`
      );

      const data = response.data.current_condition[0];

      setWeather({
        city: city,
        temp: data.temp_C,
        humidity: data.humidity,
        wind: data.windspeedKmph,
        description: data.weatherDesc[0].value,
        icon: data.weatherIconUrl[0].value,
      });
    } catch (error) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="weather-app">
      <div className="weather-card">
        <h1 className="app-title">Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name..."
            className="search-input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                searchWeather();
              }
            }}
          />

          <button
            className="search-btn"
            onClick={searchWeather}
          >
            Search
          </button>
        </div>

        {loading && (
          <p className="status-text">
            Loading...
          </p>
        )}

        {error && (
          <p className="status-text error">
            {error}
          </p>
        )}

        {weather && (
          <div className="weather-info">
            <h2 className="city-name">
              {weather.city}
            </h2>
            <img
              src={weather.icon}
              alt="Weather Icon"
              className="weather-icon"
            />

            <p className="weather-desc">
              {weather.description}
            </p>
            <h1 className="temperature">
              {weather.temp}°C
            </h1>

            <p className="description">
              💧 Humidity : {weather.humidity}%
            </p>

            <p className="description">
              🌬 Wind : {weather.wind} km/h
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;