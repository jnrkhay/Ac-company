import React, { useState, useEffect } from 'react';
import { MapPin, Info } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Campus3DMap = () => {
  const { isDark } = useTheme();
  const [buildings, setBuildings] = useState([]);
  const [selectedBuilding, setSelectedBuilding] = useState(null);

  useEffect(() => {
    fetch('/api/campus/buildings')
      .then(res => res.json())
      .then(data => setBuildings(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className={`p-8 min-h-screen ${isDark ? 'bg-gray-800 text-white' : 'bg-gray-50 text-black'}`}>
      <h1 className="text-4xl font-bold text-wine-500 mb-8">Campus Map</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 3D Map Preview */}
        <div className={`lg:col-span-2 rounded-lg shadow-lg overflow-hidden ${
          isDark ? 'bg-gray-700' : 'bg-white'
        }`}>
          <div className={`w-full h-96 flex items-center justify-center text-center ${
            isDark ? 'bg-gray-600' : 'bg-gray-100'
          }`}>
            <div className="text-center">
              <p className="text-2xl mb-4">🗺️</p>
              <p className={`text-lg font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Interactive 3D Campus Map
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Rotate, Zoom, and Navigate through the campus
              </p>
              <div className="mt-4 p-4 bg-wine-500 text-white rounded inline-block">
                3D visualization powered by Three.js
              </div>
            </div>
          </div>
          
          {/* Map Controls */}
          <div className={`p-4 border-t ${isDark ? 'border-gray-600' : 'border-gray-200'}`}>
            <p className={`text-sm mb-3 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Controls: Left-click to rotate • Right-click to pan • Scroll to zoom
            </p>
            <div className="flex gap-2">
              <button className="bg-wine-500 text-white px-4 py-2 rounded hover:bg-wine-600">
                Reset View
              </button>
              <button className="bg-accent-500 text-black px-4 py-2 rounded hover:bg-opacity-90">
                2D View
              </button>
              <button className="bg-grey text-white px-4 py-2 rounded hover:bg-opacity-90">
                Directions
              </button>
            </div>
          </div>
        </div>

        {/* Building List */}
        <div className={`rounded-lg shadow-lg overflow-y-auto max-h-96 ${
          isDark ? 'bg-gray-700' : 'bg-white'
        }`}>
          <div className={`p-4 sticky top-0 border-b ${isDark ? 'bg-gray-600 border-gray-500' : 'bg-gray-50 border-gray-200'}`}>
            <h2 className="text-xl font-bold">Buildings</h2>
          </div>
          
          <div className="p-4 space-y-3">
            {buildings.map(building => (
              <div
                key={building.id}
                onClick={() => setSelectedBuilding(building)}
                className={`p-3 rounded-lg cursor-pointer transition ${
                  selectedBuilding?.id === building.id
                    ? 'bg-wine-500 text-white'
                    : isDark ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <div className="flex items-start gap-2">
                  <MapPin size={18} className="mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">{building.name}</p>
                    <p className={`text-sm ${selectedBuilding?.id === building.id ? 'text-white' : isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {building.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Building Details */}
      {selectedBuilding && (
        <div className={`mt-8 p-6 rounded-lg shadow-lg ${isDark ? 'bg-gray-700' : 'bg-white'}`}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-3xl font-bold text-wine-500">{selectedBuilding.name}</h2>
              <p className={`mt-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {selectedBuilding.description}
              </p>
            </div>
            <button
              onClick={() => setSelectedBuilding(null)}
              className="text-2xl hover:text-wine-500"
            >
              ×
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-600' : 'bg-gray-50'}`}>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Position X</p>
              <p className="text-lg font-bold">{selectedBuilding.position[0]}</p>
            </div>
            <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-600' : 'bg-gray-50'}`}>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Position Y</p>
              <p className="text-lg font-bold">{selectedBuilding.position[1]}</p>
            </div>
            <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-600' : 'bg-gray-50'}`}>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Position Z</p>
              <p className="text-lg font-bold">{selectedBuilding.position[2]}</p>
            </div>
            <button className="bg-wine-500 text-white px-4 py-2 rounded-lg hover:bg-wine-600 col-span-2 md:col-span-1">
              Get Directions
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campus3DMap;
