/**
 * Flights Page Component
 * Demonstrates useFetch, useDebounce, useState, useEffect, conditional rendering
 * Shows flight listing with search and filter functionality
 */
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Filter, SortAsc, AlertCircle } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import useDebounce from '../hooks/useDebounce';
import FlightCard from '../components/FlightCard';
import QuickBookingPanel from '../components/QuickBookingPanel';

const Flights = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // useState for local component state management
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('price');
  const [filterFrom, setFilterFrom] = useState(searchParams.get('from') || '');
  const [filterTo, setFilterTo] = useState(searchParams.get('to') || '');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showBookingPanel, setShowBookingPanel] = useState(false);

  // useDebounce to optimize search performance - prevents excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // useFetch custom hook for data fetching with loading/error states
  const { data: flights, loading, error, refetch } = useFetch('http://localhost:3001/flights');

  // useMemo for expensive filtering and sorting operations
  const filteredAndSortedFlights = useMemo(() => {
    if (!flights) return [];

    let filtered = flights.filter(flight => {
      const matchesSearch = debouncedSearchTerm === '' || 
        flight.flightNo.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        flight.from.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        flight.to.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      
      const matchesFrom = filterFrom === '' || flight.from === filterFrom;
      const matchesTo = filterTo === '' || flight.to === filterTo;
      
      return matchesSearch && matchesFrom && matchesTo;
    });

    // Sort flights based on selected criteria
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'departure':
          return new Date(a.departure).getTime() - new Date(b.departure).getTime();
        case 'duration':
          const aDuration = new Date(a.arrival).getTime() - new Date(a.departure).getTime();
          const bDuration = new Date(b.arrival).getTime() - new Date(b.departure).getTime();
          return aDuration - bDuration;
        default:
          return 0;
      }
    });

    return filtered;
  }, [flights, debouncedSearchTerm, filterFrom, filterTo, sortBy]);

  // Event handlers demonstrating synthetic events
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value); // Synthetic event handling
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
  };

  const handleFilterFromChange = (event) => {
    setFilterFrom(event.target.value);
  };

  const handleFilterToChange = (event) => {
    setFilterTo(event.target.value);
  };

  // Methods-as-props handlers
  const handleFlightSelect = (flight) => {
    navigate(`/flights/${flight.id}`);
  };

  const handleFlightBook = (flight) => {
    setSelectedFlight(flight);
    setShowBookingPanel(true);
  };

  const handleBookingComplete = (bookingData) => {
    setShowBookingPanel(false);
    setSelectedFlight(null);
    alert(`Booking confirmed! Booking ID: ${bookingData.id}`);
    navigate('/bookings');
  };

  const handleCloseBookingPanel = () => {
    setShowBookingPanel(false);
    setSelectedFlight(null);
  };

  // useEffect for handling URL parameters on component mount
  useEffect(() => {
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    
    if (from) setFilterFrom(from);
    if (to) setFilterTo(to);
  }, [searchParams]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Available Flights</h1>
        <p className="text-gray-600">Find and book your perfect flight with SharathAirline</p>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid md:grid-cols-5 gap-4">
          {/* Search Input */}
          <div className="md:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              <Search className="inline h-4 w-4 mr-1" />
              Search Flights
            </label>
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={handleSearchChange} // Synthetic event
              placeholder="Search by flight number, route..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Filter From */}
          <div>
            <label htmlFor="filterFrom" className="block text-sm font-medium text-gray-700 mb-2">
              <Filter className="inline h-4 w-4 mr-1" />
              From
            </label>
            <select
              id="filterFrom"
              value={filterFrom}
              onChange={handleFilterFromChange} // Synthetic event
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All cities</option>
              <option value="Delhi (DEL)">Delhi (DEL)</option>
              <option value="Mumbai (BOM)">Mumbai (BOM)</option>
              <option value="Bengaluru (BLR)">Bengaluru (BLR)</option>
              <option value="Chennai (MAA)">Chennai (MAA)</option>
              <option value="Kolkata (CCU)">Kolkata (CCU)</option>
              <option value="Hyderabad (HYD)">Hyderabad (HYD)</option>
              <option value="Ahmedabad (AMD)">Ahmedabad (AMD)</option>
              <option value="Pune (PNQ)">Pune (PNQ)</option>
              <option value="Goa (GOI)">Goa (GOI)</option>
            </select>
          </div>

          {/* Filter To */}
          <div>
            <label htmlFor="filterTo" className="block text-sm font-medium text-gray-700 mb-2">
              To
            </label>
            <select
              id="filterTo"
              value={filterTo}
              onChange={handleFilterToChange} // Synthetic event
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All cities</option>
              <option value="Delhi (DEL)">Delhi (DEL)</option>
              <option value="Mumbai (BOM)">Mumbai (BOM)</option>
              <option value="Bengaluru (BLR)">Bengaluru (BLR)</option>
              <option value="Chennai (MAA)">Chennai (MAA)</option>
              <option value="Kolkata (CCU)">Kolkata (CCU)</option>
              <option value="Hyderabad (HYD)">Hyderabad (HYD)</option>
              <option value="Ahmedabad (AMD)">Ahmedabad (AMD)</option>
              <option value="Pune (PNQ)">Pune (PNQ)</option>
              <option value="Goa (GOI)">Goa (GOI)</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-2">
              <SortAsc className="inline h-4 w-4 mr-1" />
              Sort By
            </label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={handleSortChange} // Synthetic event
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="price">Price (Low to High)</option>
              <option value="departure">Departure Time</option>
              <option value="duration">Flight Duration</option>
            </select>
          </div>
        </div>
      </div>

      {/* Flight Results */}
      <div className="space-y-6">
        {/* Conditional rendering for different states */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading flights...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Flights</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={refetch}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredAndSortedFlights.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Flights Found</h3>
            <p className="text-gray-500">
              Try adjusting your search criteria or filters to find available flights.
            </p>
          </div>
        )}

        {!loading && !error && filteredAndSortedFlights.length > 0 && (
          <>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">
                {filteredAndSortedFlights.length} flight{filteredAndSortedFlights.length !== 1 ? 's' : ''} found
              </h2>
            </div>
            
            {/* Flight Cards */}
            <div className="space-y-4">
              {filteredAndSortedFlights.map(flight => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  onSelect={handleFlightSelect} // Methods-as-props
                  onBook={handleFlightBook}    // Methods-as-props
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Quick Booking Panel */}
      <QuickBookingPanel
        flight={selectedFlight}
        isVisible={showBookingPanel}
        onClose={handleCloseBookingPanel}
        onBookingComplete={handleBookingComplete}
      />
    </div>
  );
};

export default Flights;