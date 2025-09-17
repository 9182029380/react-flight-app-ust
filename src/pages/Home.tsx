/**
 * Home Page Component
 * Demonstrates hero section with quick search functionality
 * Shows useState, event handling, and navigation
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plane, MapPin, Calendar } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  
  // useState for managing search form state
  const [searchForm, setSearchForm] = useState({
    from: '',
    to: '',
    date: ''
  });

  // Synthetic event handler for form input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target; // Destructuring from synthetic event
    setSearchForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle search form submission
  const handleSearch = (event) => {
    event.preventDefault(); // Prevent default form submission
    
    // Create search params for navigation
    const searchParams = new URLSearchParams();
    if (searchForm.from) searchParams.append('from', searchForm.from);
    if (searchForm.to) searchParams.append('to', searchForm.to);
    if (searchForm.date) searchParams.append('date', searchForm.date);
    
    // Navigate to flights page with search parameters
    navigate(`/flights?${searchParams.toString()}`);
  };

  return (
    <div className="min-h-[80vh]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Welcome to SharathAirline
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Your gateway to comfortable and affordable air travel across India
          </p>
          
          {/* Quick Search Form */}
          <div className="bg-white rounded-lg shadow-2xl p-8 max-w-4xl mx-auto">
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {/* From Input */}
                <div className="text-left">
                  <label htmlFor="from" className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    From
                  </label>
                  <select
                    id="from"
                    name="from"
                    value={searchForm.from}
                    onChange={handleInputChange} // Synthetic event handling
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
                  >
                    <option value="">Select departure city</option>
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

                {/* To Input */}
                <div className="text-left">
                  <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    To
                  </label>
                  <select
                    id="to"
                    name="to"
                    value={searchForm.to}
                    onChange={handleInputChange} // Synthetic event handling
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
                  >
                    <option value="">Select destination city</option>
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

                {/* Date Input */}
                <div className="text-left">
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={searchForm.date}
                    onChange={handleInputChange} // Synthetic event handling
                    min={new Date().toISOString().split('T')[0]} // Prevent past dates
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
                  />
                </div>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 px-8 rounded-md hover:bg-blue-700 transition-colors font-semibold text-lg flex items-center justify-center space-x-2"
              >
                <Search className="h-5 w-5" />
                <span>Search Flights</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose SharathAirline?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plane className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Modern Fleet</h3>
              <p className="text-gray-600">
                Experience comfort with our modern aircraft equipped with latest amenities
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Wide Coverage</h3>
              <p className="text-gray-600">
                Connecting major cities across India with convenient flight schedules
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
              <p className="text-gray-600">
                Simple and secure online booking process with instant confirmation
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;