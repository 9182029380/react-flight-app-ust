/**
 * QuickBookingPanel Component
 * Demonstrates Formik + Yup validation, conditional rendering
 * Shows booking form when a flight is selected
 */
import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { X, User, Calendar, Users } from 'lucide-react';
import PropTypes from 'prop-types';

// Yup validation schema for form validation
const bookingSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .required('Full name is required'),
  age: Yup.number()
    .min(1, 'Age must be at least 1')
    .max(120, 'Age must be less than 120')
    .required('Age is required'),
  gender: Yup.string()
    .oneOf(['male', 'female', 'other'], 'Please select a valid gender')
    .required('Gender is required'),
  passengers: Yup.number()
    .min(1, 'At least 1 passenger required')
    .max(9, 'Maximum 9 passengers allowed')
    .required('Number of passengers is required'),
});

interface QuickBookingPanelProps {
  flight: any;
  isVisible: boolean;
  onClose: () => void;
  onBookingComplete: (bookingData: any) => void;
}

const QuickBookingPanel: React.FC<QuickBookingPanelProps> = ({ 
  flight, 
  isVisible, 
  onClose, 
  onBookingComplete 
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle form submission - demonstrates async form handling
  const handleSubmit = async (values: any) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create booking object
      const booking = {
        id: Date.now(), // Simple ID generation
        flightId: flight.id,
        flight: flight,
        passenger: values,
        bookingDate: new Date().toISOString(),
        status: 'confirmed',
        totalPrice: flight.price * values.passengers
      };
      
      // Get existing bookings from localStorage
      const existingBookings = JSON.parse(localStorage.getItem('sharathBookings') || '[]');
      const updatedBookings = [...existingBookings, booking];
      
      // Save to localStorage - demonstrates data persistence
      localStorage.setItem('sharathBookings', JSON.stringify(updatedBookings));
      
      // Notify parent component
      onBookingComplete(booking);
      
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Conditional rendering - panel only shows when visible
  if (!isVisible || !flight) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header with close button */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Quick Booking</h2>
            <button
              onClick={onClose} // Synthetic event handling
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          {/* Flight summary */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-800">{flight.flightNo}</h3>
            <p className="text-blue-600">{flight.from} → {flight.to}</p>
            <p className="text-sm text-blue-500">
              {new Date(flight.departure).toLocaleDateString('en-IN')} at{' '}
              {new Date(flight.departure).toLocaleTimeString('en-IN', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </p>
          </div>
          
          {/* Formik form with validation */}
          <Formik
            initialValues={{
              fullName: '',
              age: '',
              gender: '',
              passengers: 1
            }}
            validationSchema={bookingSchema}
            onSubmit={handleSubmit}
          >
            {({ values }) => (
              <Form>
                {/* Full Name Field */}
                <div className="mb-4">
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="inline h-4 w-4 mr-1" />
                    Full Name
                  </label>
                  <Field
                    type="text"
                    id="fullName"
                    name="fullName"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your full name"
                  />
                  <ErrorMessage name="fullName" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                {/* Age Field */}
                <div className="mb-4">
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Age
                  </label>
                  <Field
                    type="number"
                    id="age"
                    name="age"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your age"
                  />
                  <ErrorMessage name="age" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                {/* Gender Field */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <div className="flex space-x-4">
                    {['male', 'female', 'other'].map((option) => (
                      <label key={option} className="flex items-center">
                        <Field
                          type="radio"
                          name="gender"
                          value={option}
                          className="mr-2"
                        />
                        <span className="text-sm capitalize">{option}</span>
                      </label>
                    ))}
                  </div>
                  <ErrorMessage name="gender" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                {/* Passengers Field */}
                <div className="mb-6">
                  <label htmlFor="passengers" className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="inline h-4 w-4 mr-1" />
                    Number of Passengers
                  </label>
                  <Field
                    type="number"
                    id="passengers"
                    name="passengers"
                    min="1"
                    max="9"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <ErrorMessage name="passengers" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                {/* Total Price Display - conditional rendering based on passengers */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Total Price:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      ₹{(flight.price * (values.passengers || 1)).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {values.passengers || 1} passenger(s) × ₹{flight.price.toLocaleString('en-IN')}
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting} // Conditional disabling during submission
                  className={`w-full py-3 px-4 rounded-md font-semibold transition-colors ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  } text-white`}
                >
                  {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

// PropTypes for type validation
QuickBookingPanel.propTypes = {
  flight: PropTypes.object,
  isVisible: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onBookingComplete: PropTypes.func.isRequired,
};

export default QuickBookingPanel;