import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 w-full">
      <div className="w-full px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-center">
            <h3 className="text-xl font-bold">Weather App</h3>
            <p className="text-gray-400">Your daily weather companion</p>
          </div>
          
        </div>
        
        <div className="mt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Weather App. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
