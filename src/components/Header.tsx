/**
 * Header Component with Navigation
 * Demonstrates Link usage from react-router-dom
 */
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane } from 'lucide-react';
import PropTypes from 'prop-types';

const Header = () => {
  const location = useLocation();
  
  // Helper function to determine if a route is active
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <Plane className="h-8 w-8" />
            <span className="text-2xl font-bold">SharathAirline</span>
          </Link>
          
          {/* Navigation */}
          <nav>
            <ul className="flex space-x-6">
              <NavItem to="/" label="Home" isActive={isActive('/')} />
              <NavItem to="/flights" label="Flights" isActive={isActive('/flights')} />
              <NavItem to="/bookings" label="My Bookings" isActive={isActive('/bookings')} />
              <NavItem to="/about" label="About" isActive={isActive('/about')} />
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

// Separate component to demonstrate methods-as-props pattern
const NavItem = ({ to, label, isActive }) => (
  <li>
    <Link 
      to={to}
      className={`px-3 py-2 rounded transition-colors ${
        isActive 
          ? 'bg-blue-700 text-white' 
          : 'hover:bg-blue-500 hover:text-white'
      }`}
    >
      {label}
    </Link>
  </li>
);

// PropTypes for type checking - important for component reusability
NavItem.propTypes = {
  to: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
};

export default Header;