import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "5a8ad33bb0eca902194d09fb76ee5761";

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setData(res.data);
      setError("");
    } catch (err) {
      setError("City not found or API error");
      setData(null);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-indigo-600 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 text-center">

        <h1 className="text-2xl font-bold mb-4">🌤 Weather App</h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city"
            className="flex-1 p-2 border rounded-lg"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            onClick={fetchWeather}
            className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && <p className="text-gray-500">Loading...</p>}

        {/* Error */}
        {error && <p className="text-red-500">{error}</p>}

        {/* Weather Data */}
        {data && (
          <div className="bg-gray-100 p-4 rounded-xl mt-4">
            <h2 className="text-xl font-semibold">{data.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
              alt="weather icon"
              className="mx-auto"
            />

            <p className="text-3xl font-bold">{data.main.temp}°C</p>
            <p className="capitalize">{data.weather[0].description}</p>

            <div className="flex justify-between mt-4 text-sm">
              <span>💧 {data.main.humidity}%</span>
              <span>🌬 {data.wind.speed} m/s</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;