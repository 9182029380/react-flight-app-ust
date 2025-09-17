/**
 * FlightDetails Page Component
 * Demonstrates useParams, useRef, more complex state management
 * Shows detailed flight information and booking functionality
 */
import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Users, IndianRupee, Calendar, Info, CheckCircle } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import QuickBookingPanel from '../components/QuickBookingPanel';

const FlightDetails = () => {
  const { id } = useParams(); // useParams to get route parameters
  const navigate = useNavigate();
  
  // useRef example - for focusing on booking button after page load
  const bookingButtonRef = useRef(null);
  
  // useState for component state
  const [showBookingPanel, setShowBookingPanel] = useState(false);
  
  // useFetch to get specific flight details
  const { data: flight, loading, error } = useFetch(`http://localhost:3001/flights/${id}`);

  // useEffect with useRef example - focus management
  useEffect(() => {
    // Scroll to booking button when flight data loads (accessibility improvement)
    if (flight && bookingButtonRef.current) {
      // Uncomment the next line if you want auto-focus (can be annoying for users)
      // bookingButtonRef.current.focus();
    }
  }, [flight]);

  // Synthetic event handlers
  const handleBackClick = (event) => {
    event.preventDefault();
    navigate(-1); // Go back to previous page
  };

  const handleBookingClick = (event) => {
    event.preventDefault();
    setShowBookingPanel(true);
  };

  const handleBookingComplete = (bookingData) => {
    setShowBookingPanel(false);
    alert(`Booking confirmed! Booking ID: ${bookingData.id}`);
    navigate('/bookings');
  };

  const handleCloseBookingPanel = () => {
    setShowBookingPanel(false);
  };

  // Helper functions for formatting
  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    return {
      date: date.toLocaleDateString('en-IN', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      time: date.toLocaleTimeString('en-IN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
  };

  const calculateDuration = (departure, arrival) => {
    const diff = new Date(arrival).getTime() - new Date(departure).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  // Conditional rendering for loading state
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading flight details...</p>
        </div>
      </div>
    );
  }

  // Conditional rendering for error state
  if (error || !flight) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <Info className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-red-800 mb-2">Flight Not Found</h3>
          <p className="text-red-600 mb-4">
            {error || 'The requested flight could not be found.'}
          </p>
          <button
            onClick={handleBackClick}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Back to Flights
          </button>
        </div>
      </div>
    );
  }

  const departure = formatDateTime(flight.departure);
  const arrival = formatDateTime(flight.arrival);
  const duration = calculateDuration(flight.departure, flight.arrival);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={handleBackClick} // Synthetic event handling
        className="flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Flights
      </button>

      {/* Flight Details Card */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white p-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">{flight.flightNo}</h1>
              <p className="text-blue-100 text-lg">{flight.airline}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold flex items-center">
                <IndianRupee className="h-8 w-8" />
                {flight.price.toLocaleString('en-IN')}
              </p>
              <p className="text-blue-100">per person</p>
            </div>
          </div>
        </div>

        {/* Flight Route and Timing */}
        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Departure Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-green-600" />
                Departure
              </h2>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-2xl font-bold text-green-800">{departure.time}</p>
                <p className="text-green-700 font-medium">{flight.from}</p>
                <p className="text-green-600 text-sm flex items-center mt-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  {departure.date}
                </p>
              </div>
            </div>

            {/* Arrival Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-red-600" />
                Arrival
              </h2>
              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-2xl font-bold text-red-800">{arrival.time}</p>
                <p className="text-red-700 font-medium">{flight.to}</p>
                <p className="text-red-600 text-sm flex items-center mt-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  {arrival.date}
                </p>
              </div>
            </div>
          </div>

          {/* Flight Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Duration</p>
              <p className="text-lg font-semibold">{duration}</p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Available Seats</p>
              <p className="text-lg font-semibold">{flight.seats}</p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <CheckCircle className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Status</p>
              <p className="text-lg font-semibold text-green-600">Available</p>
            </div>
          </div>

          {/* Amenities Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Flight Amenities</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span>Complimentary meals</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span>In-flight entertainment</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span>Wi-Fi available</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span>Extra legroom</span>
              </div>
            </div>
          </div>

          {/* Booking Button */}
          <div className="text-center">
            <button
              ref={bookingButtonRef} // useRef example for DOM manipulation
              onClick={handleBookingClick} // Synthetic event handling
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Book This Flight
            </button>
          </div>
        </div>
      </div>

      {/* Quick Booking Panel */}
      <QuickBookingPanel
        flight={flight}
        isVisible={showBookingPanel}
        onClose={handleCloseBookingPanel}
        onBookingComplete={handleBookingComplete}
      />
    </div>
  );
};

export default FlightDetails;