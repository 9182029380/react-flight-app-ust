/**
 * FlightCard Component
 * Demonstrates props, PropTypes, and event handling (methods-as-props)
 * Shows individual flight information with booking action
 */
import React from 'react';
import { Clock, MapPin, Users, IndianRupee } from 'lucide-react';
import PropTypes from 'prop-types';

// PropTypes interface for better type checking
interface FlightCardProps {
  flight: {
    id: number;
    airline: string;
    flightNo: string;
    from: string;
    to: string;
    departure: string;
    arrival: string;
    price: number;
    seats: number;
  };
  onSelect?: (flight: any) => void; // Methods-as-props pattern
  onBook?: (flight: any) => void;   // Optional booking handler
}

const FlightCard: React.FC<FlightCardProps> = ({ flight, onSelect, onBook }) => {
  
  // Helper function to format time from ISO string
  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Helper function to format date
  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    });
  };

  // Synthetic event handler - demonstrates event handling in React
  const handleCardClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault(); // Demonstrate preventDefault with synthetic events
    if (onSelect) {
      onSelect(flight);
    }
  };

  // Synthetic event handler for booking button
  const handleBookClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation(); // Prevent card click when booking
    if (onBook) {
      onBook(flight);
    }
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={handleCardClick} // Synthetic event handling
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{flight.flightNo}</h3>
          <p className="text-sm text-gray-600">{flight.airline}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600 flex items-center">
            <IndianRupee className="h-6 w-6" />
            {flight.price.toLocaleString('en-IN')}
          </p>
          <p className="text-sm text-gray-500">per person</p>
        </div>
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-4">
          <div>
            <p className="text-xl font-semibold">{formatTime(flight.departure)}</p>
            <p className="text-sm text-gray-600 flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {flight.from}
            </p>
          </div>
          
          <div className="flex-1 px-4">
            <div className="border-t border-gray-300 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Clock className="h-4 w-4 text-gray-400 bg-white px-1" />
              </div>
            </div>
            <p className="text-center text-xs text-gray-500 mt-1">
              {formatDate(flight.departure)}
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-xl font-semibold">{formatTime(flight.arrival)}</p>
            <p className="text-sm text-gray-600 flex items-center justify-end">
              <MapPin className="h-4 w-4 mr-1" />
              {flight.to}
            </p>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex items-center text-gray-600">
          <Users className="h-4 w-4 mr-2" />
          <span className="text-sm">{flight.seats} seats available</span>
        </div>
        
        {/* Conditional rendering for booking button */}
        {onBook && (
          <button
            onClick={handleBookClick} // Synthetic event with stopPropagation
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Book Now
          </button>
        )}
      </div>
    </div>
  );
};

// PropTypes validation - important for component reusability and debugging
FlightCard.propTypes = {
  flight: PropTypes.shape({
    id: PropTypes.number.isRequired,
    airline: PropTypes.string.isRequired,
    flightNo: PropTypes.string.isRequired,
    from: PropTypes.string.isRequired,
    to: PropTypes.string.isRequired,
    departure: PropTypes.string.isRequired,
    arrival: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    seats: PropTypes.number.isRequired,
  }).isRequired,
  onSelect: PropTypes.func, // Method-as-prop
  onBook: PropTypes.func,   // Method-as-prop
};

export default FlightCard;