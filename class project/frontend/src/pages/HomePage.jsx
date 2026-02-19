import React from 'react';
import { useTheme } from '../context/ThemeContext';

const HomePage = () => {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-800 text-white' : 'bg-gray-50 text-black'}`}>
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-wine-500 to-wine-600 flex items-center justify-center text-center">
        <div className="px-4">
          <h1 className="text-5xl font-bold text-white mb-4">Welcome to Smart Campus Twin</h1>
          <p className="text-xl text-wine-100 mb-8">
            Your all-in-one platform for campus navigation, bookings, and marketplace
          </p>
          <button className="bg-white text-wine-500 px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition">
            Explore Campus
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-wine-500">Our Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: '🗺️', title: '3D Campus Map', desc: 'Interactive 3D visualization of campus buildings and facilities' },
            { icon: '🤖', title: 'AI Assistant', desc: 'Smart assistant to answer questions and provide campus information' },
            { icon: '📱', title: 'Booking System', desc: 'Reserve classrooms, study rooms, and facilities easily' },
            { icon: '🛍️', title: 'Marketplace', desc: 'Buy products and services directly from campus vendors' }
          ].map((feature, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-lg shadow-lg text-center transition hover:shadow-xl ${
                isDark ? 'bg-gray-700' : 'bg-white'
              }`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-wine-500">{feature.title}</h3>
              <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className={`py-12 ${isDark ? 'bg-gray-700' : 'bg-wine-50'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '15+', label: 'Campus Buildings' },
              { number: '500+', label: 'Marketplace Items' },
              { number: '1000+', label: 'Active Users' },
              { number: '24/7', label: 'AI Support' }
            ].map((stat, idx) => (
              <div key={idx}>
                <p className="text-3xl font-bold text-wine-500 mb-2">{stat.number}</p>
                <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-wine-500">Ready to explore the campus?</h2>
          <button className="bg-wine-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-wine-600 transition">
            Get Started Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
