import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Card } from '../components/ui';

function Tracking() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold text-pink-600 mb-4">
          Track Rescue PH-1700
        </h1>
        <div className="bg-green-100 text-green-800 px-6 py-3 rounded-xl inline-flex items-center gap-2 font-semibold max-w-max mx-auto">
          <Heart className="w-5 h-5" />
          Milo - Stable Condition
        </div>
      </motion.div>

      <Card className="p-12 relative">
        {[
          { time: "10:12 AM", status: "Report Submitted", icon: "📸", color: "blue" },
          { time: "10:20 AM", status: "Paws Care Assigned", icon: "✅", color: "green" },
          { time: "10:35 AM", status: "Team Dispatched", icon: "🚚", color: "yellow" },
          { time: "11:10 AM", status: "Milo Admitted", icon: "🏥", color: "green" },
          { time: "2:00 PM", status: "Fracture Confirmed", icon: "📈", color: "orange" },
        ].map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-6 mb-12"
          >
            <div className="w-16 shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-xl ml-auto mr-4 ${
                  step.color === "green"
                    ? "bg-green-500"
                    : step.color === "yellow"
                    ? "bg-yellow-500"
                    : step.color === "orange"
                    ? "bg-orange-500"
                    : "bg-blue-500"
                }`}
              >
                {step.icon}
              </div>
              <div className="text-right text-sm text-gray-500 mt-2">
                {step.time}
              </div>
            </div>
            <div className="flex-1 py-2">
              <div className="font-bold text-xl text-gray-900">
                {step.status}
              </div>
            </div>
          </motion.div>
        ))}
      </Card>
    </div>
  );
}

export default Tracking;
