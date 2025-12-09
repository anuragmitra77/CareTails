import React from 'react';
import { MapHybrid } from '../components/map/index.jsx';
import { MAP_PAGE_MARKERS } from '../constants/data';

function MapPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex-1">
      <h1 className="text-4xl font-bold text-pink-600 text-center mb-8">
        Live Rescue Map
      </h1>
      <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
        Real-time locations of animals needing help across Bangalore
      </p>
      <MapHybrid 
        center={[12.9716, 77.5946]} 
        zoom={12}
        markers={MAP_PAGE_MARKERS}
        styleHeight="70vh" 
      />
    </div>
  );
}

export default MapPage;
