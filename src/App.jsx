import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import About from "./components/About";
import Footer from "./components/footer";

function App() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "fba9477c962b0ac21b94bbf5ac9a6e94";

  const searchWeather = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=${API_KEY}`
      );
      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);
      setQuery("");
    } catch (err) {
      setError(err.message);
      setWeather({});
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <div className="min-h-screen bg-[#10172a] text-white flex flex-col items-center px-4 py-10">
      <h1 className="mb-8 text-center text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500">Weather Forecast App</h1>

      {/*  Search Bar */}
      <SearchBar query={query} setQuery={setQuery} searchWeather={searchWeather} />

      {/* Loading */}
      {loading && <p className="mt-6 text-gray-400">Loading...</p>}

      {/* Error */}
      {error && <p className="mt-6 text-red-400">{error}</p>}

      {/*  Weather Card */}
      {weather.main && (
        <div className="w-full max-w-4xl mt-10">
          <WeatherCard weather={weather} />
        </div>
      )}
      <div>
        <About />
      </div>
    </div>
        <Footer />
    </>
  );
}

export default App;
