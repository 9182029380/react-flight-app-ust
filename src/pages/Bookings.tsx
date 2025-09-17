/**
 * Bookings Page Component
 * Demonstrates localStorage usage, useEffect, useState
 * Shows user's bookings with cancel functionality
 */
import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, IndianRupee, Trash2, AlertCircle } from 'lucide-react';

const Bookings = () => {
  // useState for managing bookings and loading state
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect to load bookings from localStorage on component mount
  useEffect(() => {
    const loadBookings = () => {
      try {
        const savedBookings = localStorage.getItem('sharathBookings');
        const parsedBookings = savedBookings ? JSON.parse(savedBookings) : [];
        setBookings(parsedBookings);
      } catch (error) {
        console.error('Error loading bookings:', error);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    // Simulate loading delay for better UX
    setTimeout(loadBookings, 500);
  }, []);

  // Function to cancel a booking
  const handleCancelBooking = (event, bookingId) => {
    event.preventDefault(); // Synthetic event handling
    
    const confirmCancel = window.confirm('Are you sure you want to cancel this booking?');
    
    if (confirmCancel) {
      try {
        // Filter out the cancelled booking
        const updatedBookings = bookings.filter(booking => booking.id !== bookingId);
        
        // Update localStorage
        localStorage.setItem('sharathBookings', JSON.stringify(updatedBookings));
        
        // Update component state
        setBookings(updatedBookings);
        
        alert('Booking cancelled successfully');
      } catch (error) {
        console.error('Error cancelling booking:', error);
        alert('Error cancelling booking. Please try again.');
      }
    }
  };

  // Function to clear all bookings (admin feature)
  const handleClearAllBookings = (event) => {
    event.preventDefault();
    
    const confirmClear = window.confirm('Are you sure you want to clear all bookings? This cannot be undone.');
    
    if (confirmClear) {
      localStorage.removeItem('sharathBookings');
      setBookings([]);
      alert('All bookings cleared');
    }
  };

  // Helper function to format date
  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Helper function to format time
  const formatTime = (isoString) => {
    return new Date(isoString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Conditional rendering for loading state
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Bookings</h1>
          <p className="text-gray-600">Manage your flight reservations</p>
        </div>
        
        {/* Clear All Button - conditional rendering */}
        {bookings.length > 0 && (
          <button
            onClick={handleClearAllBookings} // Synthetic event handling
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors flex items-center space-x-2"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Bookings List */}
      {bookings.length === 0 ? (
        // Empty state - conditional rendering
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-600 mb-2">No Bookings Found</h2>
          <p className="text-gray-500 mb-6">
            You haven't made any flight bookings yet. Start exploring our available flights!
          </p>
          <a
            href="/flights"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
          >
            Browse Flights
          </a>
        </div>
      ) : (
        // Bookings list
        <div className="space-y-6">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
              <div className="p-6">
                {/* Booking Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      Booking #{booking.id}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Booked on {formatDate(booking.bookingDate)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      booking.status === 'confirmed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                    <button
                      onClick={(event) => handleCancelBooking(event, booking.id)} // Synthetic event with parameter
                      className="text-red-600 hover:text-red-800 transition-colors"
                      title="Cancel booking"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Flight Details */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Flight Details</h4>
                    <div className="space-y-2">
                      <p><span className="font-medium">Flight:</span> {booking.flight.flightNo}</p>
                      <p><span className="font-medium">Airline:</span> {booking.flight.airline}</p>
                      <p className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {booking.flight.from} → {booking.flight.to}
                      </p>
                      <p className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(booking.flight.departure)} at {formatTime(booking.flight.departure)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Passenger Details</h4>
                    <div className="space-y-2">
                      <p><span className="font-medium">Name:</span> {booking.passenger.fullName}</p>
                      <p><span className="font-medium">Age:</span> {booking.passenger.age} years</p>
                      <p><span className="font-medium">Gender:</span> {booking.passenger.gender}</p>
                      <p className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {booking.passenger.passengers} passenger(s)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Total Amount Paid:</span>
                    <span className="text-2xl font-bold text-blue-600 flex items-center">
                      <IndianRupee className="h-6 w-6" />
                      {booking.totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {booking.passenger.passengers} passenger(s) × ₹{booking.flight.price.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookings;