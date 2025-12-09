import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Card, Button } from '../components/ui';
import { CURRENT_REQUESTS } from '../constants/data';

function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex-1">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-pink-600 mb-4">NGO Dashboard</h1>
        <div className="bg-pink-100 text-pink-800 px-6 py-3 rounded-xl inline-flex items-center gap-2 font-semibold max-w-max mx-auto">
          <Heart className="w-5 h-5" />
          12 Active Cases
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { value: '12', label: 'Open Cases', sub: 'Urgent priority', color: 'pink' },
          { value: '5', label: 'Capacity Left', sub: '15 total beds', color: 'green' },
          { value: '48', label: 'Monthly Rescues', sub: 'This month', color: 'blue' },
        ].map((stat, i) => (
          <Card key={i} className="text-center p-10">
            <div className={`text-4xl font-bold text-${stat.color}-600 mb-4`}>{stat.value}</div>
            <div className="text-xl font-bold text-gray-800">{stat.label}</div>
            <div className="text-sm text-gray-500">{stat.sub}</div>
          </Card>
        ))}
      </div>

      <Card className="p-8">
        <h3 className="font-bold text-2xl text-pink-600 mb-8 flex items-center gap-2">
          📋 Current Requests
        </h3>
        <div className="space-y-4">
          {CURRENT_REQUESTS.map((request, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-4 bg-pink-50 rounded-xl hover:bg-pink-100 transition-all"
            >
              <div>
                <div className="font-bold text-lg">{request.id}</div>
                <div className="text-sm text-gray-600">
                  {request.type} • {request.location}
                </div>
              </div>
              <Button variant="secondary" className="px-6 py-2">
                Assign
              </Button>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default Dashboard;
