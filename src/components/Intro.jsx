import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Intro = () => {
  const navigate = useNavigate();
  const fullText = "Welcome to Weather Forecast App";
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting) {
        setText(fullText.slice(0, index + 1));
        setIndex(index + 1);

        if (index + 1 === fullText.length) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setText(fullText.slice(0, index - 1));
        setIndex(index - 1);

        if (index - 1 === 0) {
          setIsDeleting(false);
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? speed / 2 : speed);
    return () => clearTimeout(timer);
  }, [text, index, isDeleting]);

  const handleGetStarted = () => {
    navigate("/dashboard");
  };

  const renderColoredText = () => {
    const weatherStart = fullText.indexOf("Weather Forecast");
    if (weatherStart === -1 || text.length <= weatherStart) {
      return text; 
    }

    const before = text.slice(0, weatherStart);
    const colored = text.slice(weatherStart); 

    return (
      <>
        {before}
        <span className="text-orange-500">{colored}</span>
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#10172a] text-white p-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center">
        {renderColoredText()}
        <span className="blinking-cursor"></span>
      </h1>

      <p className="text-xl md:text-2xl mb-8 text-center max-w-2xl">
        Get real-time weather updates and forecasts for any location around the world
      </p>

      <button
        onClick={handleGetStarted}
        className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-blue-100 transition-colors duration-300 shadow-lg"
      >
        Get Started
      </button>

      <style>
        {`
          .blinking-cursor {
            display: inline-block;
            margin-left: 2px;
            width: 1px;
            background-color: white;
            animation: blink 0.8s steps(2, start) infinite;
          }
          @keyframes blink {
            0%, 50%, 100% { opacity: 1; }
            25%, 75% { opacity: 0; }
          }
        `}
      </style>
    </div>
  );
};

export default Intro;
