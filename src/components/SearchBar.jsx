import React from "react";

export default function SearchBar({ query, setQuery, searchWeather }) {
  return (
    <form
      onSubmit={searchWeather}
      className="w-full flex flex-col sm:flex-row gap-2 justify-center items-center py-4"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter city name..."
        className="w-full sm:w-1/2 px-3 py-1.5 rounded-lg text-white bg-[#1e293b]/70 border border-gray-500 focus:outline-none focus:border-blue-400 placeholder-gray-400"
      />
      <button
        type="submit"
        className="px-4 py-1.5 bg-blue-600/80 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  );
}
