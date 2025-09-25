import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500">About Weather Forecast App</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Features</h2>
        <ul className="list-disc pl-6">
          <li>Real-time weather data from reliable meteorological sources</li>
          <li>1-day weather forecast with detailed hourly predictions</li>
          <li>Interactive weather maps showing temperature, precipitation, and wind patterns</li>
          <li>Location-based automatic weather updates</li>
          <li>Severe weather alerts and notifications</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
        <p className="mb-4">
          Our weather forecast app uses advanced meteorological APIs to provide accurate 
          weather predictions. The app collects data from multiple weather stations and 
          satellites to ensure reliability and precision in forecasting.
        </p>
        <p>
          We update our forecasts every 3 hours to maintain accuracy and provide 
          users with the most current weather information for their location.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Data Sources</h2>
        <p className="mb-4">
          We integrate data from multiple reliable sources including:
        </p>
        <ul className="list-disc pl-6">
          <li>National Weather Service</li>
          <li>Global Forecast System (GFS)</li>
          <li>Local weather stations</li>
          <li>Satellite imagery</li>
        </ul>
      </section>
    </div>
  );
};

export default About;
