import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Card, Button } from '../components/ui';

function Fundraising() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex-1">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold text-pink-600 mb-4">
          Fundraising Hub
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Support recovery treatments directly
        </p>
      </motion.div>

      {/* 2 Campaign Cards - ORIGINAL DESIGN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Milo Card - PINK */}
        <Card className="group overflow-hidden">
          <div className="h-48 bg-linear-to-br from-pink-400 to-pink-500 flex items-center justify-center text-white text-4xl mb-6 group-hover:scale-105 transition-transform">
            🐕 Milo
          </div>
          <h3 className="font-bold text-2xl text-gray-900 mb-4">
            Surgery Fund
          </h3>
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Raised ₹32,000</span>
              <span>Goal ₹50,000</span>
            </div>
            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
              <div 
                className="h-full bg-linear-to-r from-pink-400 to-pink-500 rounded-full transition-all w-[64%]"
              />
            </div>
          </div>
          <Button className="w-full" size="lg">
            Donate Now
          </Button>
        </Card>

        {/* Luna Card - BLUE */}
        <Card className="group overflow-hidden">
          <div className="h-48 bg-linear-to-br from-blue-400 to-blue-500 flex items-center justify-center text-white text-4xl mb-6 group-hover:scale-105 transition-transform">
            🐱 Luna
          </div>
          <h3 className="font-bold text-2xl text-gray-900 mb-4">
            Winter Shelter
          </h3>
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Raised ₹12,000</span>
              <span>Goal ₹80,000</span>
            </div>
            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
              <div 
                className="h-full bg-linear-to-r from-blue-400 to-blue-500 rounded-full transition-all w-[15%]"
              />
            </div>
          </div>
          <Button className="w-full" size="lg">
            Donate Now
          </Button>
        </Card>
      </div>

      {/* Total Impact Card - ORIGINAL */}
      <Card className="p-12 text-center">
        <Heart className="w-24 h-24 text-pink-400 mx-auto mb-8 animate-pulse" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Total Impact</h2>
        <div className="text-5xl font-black text-pink-600 mb-4">₹2.4L</div>
        <div className="text-xl text-gray-600">
          Raised for 128 animals this year
        </div>
      </Card>
    </div>
  );
}

export default Fundraising;
