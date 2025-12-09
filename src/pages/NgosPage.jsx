import React from 'react';
import { Card } from '../components/ui';

function NgosPage() {
  const NGOs = [
    { name: 'Paws Care', location: 'Bangalore', cases: 48, contact: '+91 98765 43210' },
    { name: 'Stray Relief', location: 'Mumbai', cases: 32, contact: '+91 87654 32109' },
    { name: 'Animal Aid', location: 'Delhi', cases: 28, contact: '+91 76543 21098' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex-1"> {/* py-12 instead of py-16 */}
      <h1 className="text-4xl font-bold text-pink-600 text-center mb-12">
        NGO Directory
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {NGOs.map((ngo, i) => (
          <Card key={i} className="p-6 hover:shadow-xl transition-all">
            <h3 className="font-bold text-xl text-pink-600 mb-2">{ngo.name}</h3>
            <div className="text-sm text-gray-600 mb-3">{ngo.location}</div>
            <div className="text-2xl font-bold text-gray-900 mb-4">{ngo.cases}</div>
            <div className="text-sm text-gray-500 mb-4">Active cases</div>
            <div className="text-sm font-mono text-pink-600 mb-6">{ngo.contact}</div>
            <button className="w-full bg-pink-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-pink-600 transition-all">
              Contact NGO
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default NgosPage;
