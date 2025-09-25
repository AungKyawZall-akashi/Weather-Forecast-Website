import React from "react";

export default function WeatherCard({ weather }) {
  if (!weather.main) return null;

  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-between bg-[#1e293b]/80 backdrop-blur-md text-white rounded-2xl shadow-lg p-6 gap-6 transition-all duration-300 hover:bg-[#1e293b]/90">
      
      {/*Location & Icon */}
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-400">
          {weather.name}, {weather.sys.country}
        </h2>
        <p className="capitalize text-gray-300/90">{weather.weather[0].description}</p>
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
          className="w-24 h-24 drop-shadow-lg"
        />
      </div>

      {/* Temperature */}
      <div className="text-center sm:text-right flex flex-col items-center sm:items-end">
        <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500">
          {Math.round(weather.main.temp)}°C
        </p>
        <p className="text-lg text-gray-300/90 mt-1">Feels like: {Math.round(weather.main.feels_like)}°C</p>
      </div>

      {/* Extra Info */}
      <div className="flex gap-8 text-center sm:text-right backdrop-blur-sm bg-white/5 p-4 rounded-xl">
        <div>
          <p className="font-semibold text-blue-200">💧 Humidity</p>
          <p className="text-gray-300/90">{weather.main.humidity}%</p>
        </div>
        <div>
          <p className="font-semibold text-blue-200">🌬️ Wind</p>
          <p className="text-gray-300/90">{weather.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
}
