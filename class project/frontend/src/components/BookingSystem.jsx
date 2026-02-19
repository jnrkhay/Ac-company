import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const BookingSystem = () => {
  const { isDark } = useTheme();
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    resource: '',
    date: '',
    startTime: '',
    endTime: '',
    purpose: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user123',
          resourceId: formData.resource,
          startTime: `${formData.date}T${formData.startTime}`,
          endTime: `${formData.date}T${formData.endTime}`,
          type: formData.purpose
        })
      });
      
      const booking = await response.json();
      setBookings([...bookings, booking]);
      setSubmitted(true);
      setFormData({ resource: '', date: '', startTime: '', endTime: '', purpose: '' });
      
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className={`p-8 min-h-screen ${isDark ? 'bg-gray-800 text-white' : 'bg-gray-50 text-black'}`}>
      <h1 className="text-4xl font-bold text-wine-500 mb-8">Campus Booking System</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Booking Form */}
        <div className={`p-6 rounded-lg shadow-lg ${isDark ? 'bg-gray-700' : 'bg-white'}`}>
          <h2 className="text-2xl font-bold mb-6">Make a Booking</h2>
          
          {submitted && (
            <div className="mb-4 p-4 bg-green-500 text-white rounded-lg flex items-center gap-2">
              <Check size={20} /> Booking confirmed!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-semibold mb-2">Resource</label>
              <select
                name="resource"
                value={formData.resource}
                onChange={handleChange}
                required
                className={`w-full p-2 border rounded-lg focus:outline-none ${
                  isDark 
                    ? 'bg-gray-600 border-gray-500 text-white' 
                    : 'bg-white border-gray-300'
                }`}
              >
                <option value="">Select a resource</option>
                <option value="classroom">Classroom</option>
                <option value="study-room">Study Room</option>
                <option value="gym">Gym</option>
                <option value="lab">Lab</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-2">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className={`w-full p-2 border rounded-lg focus:outline-none ${
                  isDark 
                    ? 'bg-gray-600 border-gray-500 text-white' 
                    : 'bg-white border-gray-300'
                }`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-2">Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                  className={`w-full p-2 border rounded-lg focus:outline-none ${
                    isDark 
                      ? 'bg-gray-600 border-gray-500 text-white' 
                      : 'bg-white border-gray-300'
                  }`}
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">End Time</label>
                <input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                  className={`w-full p-2 border rounded-lg focus:outline-none ${
                    isDark 
                      ? 'bg-gray-600 border-gray-500 text-white' 
                      : 'bg-white border-gray-300'
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">Purpose</label>
              <input
                type="text"
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                placeholder="e.g., Class, Study, Exercise"
                required
                className={`w-full p-2 border rounded-lg focus:outline-none ${
                  isDark 
                    ? 'bg-gray-600 border-gray-500 text-white' 
                    : 'bg-white border-gray-300'
                }`}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-wine-500 text-white py-2 rounded-lg font-semibold hover:bg-wine-600 transition"
            >
              Book Now
            </button>
          </form>
        </div>

        {/* My Bookings */}
        <div className={`p-6 rounded-lg shadow-lg ${isDark ? 'bg-gray-700' : 'bg-white'}`}>
          <h2 className="text-2xl font-bold mb-6">My Bookings</h2>
          
          {bookings.length === 0 ? (
            <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              No bookings yet. Create one to get started!
            </p>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className={`p-4 rounded-lg border-l-4 border-wine-500 ${
                    isDark ? 'bg-gray-600' : 'bg-gray-50'
                  }`}
                >
                  <p className="font-semibold text-lg">{booking.type}</p>
                  <div className="flex items-center gap-2 mt-2 text-sm">
                    <MapPin size={16} />
                    <span>{booking.resourceId}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-sm">
                    <Calendar size={16} />
                    <span>{new Date(booking.startTime).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-sm">
                    <Clock size={16} />
                    <span>{new Date(booking.startTime).toLocaleTimeString()} - {new Date(booking.endTime).toLocaleTimeString()}</span>
                  </div>
                  <span className="inline-block mt-3 px-3 py-1 bg-green-500 text-white text-xs rounded-full">
                    {booking.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingSystem;
