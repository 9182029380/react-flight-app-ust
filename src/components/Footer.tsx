/**
 * Footer Component
 * Simple footer with brand information
 */
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-lg font-semibold mb-2">SharathAirline</p>
          <p className="text-gray-400">Your trusted partner for comfortable air travel across India</p>
          <p className="text-gray-500 text-sm mt-2">
            © 2025 SharathAirline. Built with React for learning purposes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;