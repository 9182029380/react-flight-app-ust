/**
 * About Page Component
 * Simple static content page demonstrating basic component structure
 */
import React from 'react';
import { Plane, Users, MapPin, Award, Heart, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About SharathAirline</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Your trusted partner for comfortable and affordable air travel across India since 2020
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-blue-50 rounded-lg p-8 mb-12">
        <div className="text-center">
          <Plane className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            To connect people across India with safe, reliable, and affordable air travel while 
            providing exceptional customer service and maintaining the highest standards of safety 
            and comfort.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="text-center p-6 bg-white rounded-lg shadow-md">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Customer First</h3>
          <p className="text-gray-600">
            We prioritize our customers' comfort and satisfaction in every aspect of our service
          </p>
        </div>

        <div className="text-center p-6 bg-white rounded-lg shadow-md">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Wide Network</h3>
          <p className="text-gray-600">
            Connecting major cities across India with convenient schedules and competitive prices
          </p>
        </div>

        <div className="text-center p-6 bg-white rounded-lg shadow-md">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="h-8 w-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Safety First</h3>
          <p className="text-gray-600">
            Maintaining the highest safety standards with regular maintenance and trained crew
          </p>
        </div>
      </div>

      {/* Company Stats */}
      <div className="bg-gray-800 text-white rounded-lg p-8 mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">Our Journey</h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-blue-400 mb-2">5+</div>
            <div className="text-gray-300">Years of Service</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-400 mb-2">50K+</div>
            <div className="text-gray-300">Happy Customers</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-yellow-400 mb-2">15</div>
            <div className="text-gray-300">Cities Connected</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-pink-400 mb-2">99.8%</div>
            <div className="text-gray-300">On-Time Performance</div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Our Values</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex items-start space-x-4 p-6 bg-blue-50 rounded-lg">
            <Award className="h-8 w-8 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Excellence</h3>
              <p className="text-gray-700">
                We strive for excellence in every aspect of our operations, from aircraft maintenance 
                to customer service, ensuring the best possible experience for our passengers.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-6 bg-green-50 rounded-lg">
            <Heart className="h-8 w-8 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Care</h3>
              <p className="text-gray-700">
                We genuinely care about our passengers' well-being and comfort, treating every 
                customer as part of the SharathAirline family with warmth and respect.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-6 bg-purple-50 rounded-lg">
            <Shield className="h-8 w-8 text-purple-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Trust</h3>
              <p className="text-gray-700">
                Building trust through transparency, reliability, and consistent service delivery, 
                making us the preferred choice for air travel across India.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-6 bg-yellow-50 rounded-lg">
            <Plane className="h-8 w-8 text-yellow-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Innovation</h3>
              <p className="text-gray-700">
                Continuously improving our services through technology and innovation, making 
                air travel more accessible, convenient, and enjoyable for everyone.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Get In Touch</h2>
        <p className="text-gray-600 mb-6">
          Have questions or need assistance? We're here to help make your journey smooth and comfortable.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="text-sm text-gray-600">
            <strong>Customer Support:</strong> 1800-SHARATH (1800-742-7284)
          </div>
          <div className="text-sm text-gray-600">
            <strong>Email:</strong> support@sharathairline.com
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;