import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui';

function Analytics() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex-1">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-pink-600 mb-4">
          Analytics Dashboard
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Data-driven insights for better rescues
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <Card>
          <h3 className="font-bold text-xl text-pink-600 mb-6">
            📈 Monthly Rescues
          </h3>
          <div className="space-y-4">
            {[
              { month: "Jan", value: 30 },
              { month: "Feb", value: 45 },
              { month: "Mar", value: 60 },
              { month: "Apr", value: 50 },
              { month: "May", value: 70 },
            ].map((d, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-pink-400"></div>
                <div className="flex-1">
                  <div className="font-semibold">{d.month}</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {d.value}
                  </div>
                </div>
                <div className="w-24 h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-pink-400 to-pink-500 rounded-full transition-all"
                    style={{ width: `${(d.value / 70) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-xl text-pink-600 mb-6">
            📍 Rescue Hotspots
          </h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-6 bg-linear-to-br from-pink-50 to-pink-100 rounded-xl">
              <div className="text-3xl font-bold text-pink-600">42%</div>
              <div className="text-sm text-gray-600 mt-1">New Town</div>
            </div>
            <div className="p-6 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="text-3xl font-bold text-blue-600">28%</div>
              <div className="text-sm text-gray-600 mt-1">MG Road</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Analytics;
