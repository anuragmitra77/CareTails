import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Upload, MapPin } from 'lucide-react';
import { MapHybrid } from '../components/map/index.jsx';
import { IMGS, STATS, HOME_MARKERS } from '../constants/data';

function Home() {
  return (
    <main>
      {/* HERO SECTION - ORIGINAL */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-linear-to-br from-pink-50 to-white pb-12"
      >
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-extrabold text-pink-600">
              CareTails — faster rescues, transparent care
            </h1>
            <p className="mt-4 text-gray-600">
              Report animals in distress with a photo and location — we forward
              reports to nearby NGOs and track treatment updates in real-time.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                to="/report"
                className="inline-flex items-center gap-2 bg-pink-500 text-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all font-semibold"
              >
                <Upload className="w-5 h-5" />
                Report Now
              </Link>
              <Link
                to="/map"
                className="inline-flex items-center gap-2 border-2 border-pink-300 px-6 py-3 rounded-lg hover:bg-pink-50 transition-all"
              >
                <MapPin className="w-5 h-5" />
                View Map
              </Link>
            </div>
            <div className="mt-6 text-sm text-gray-500">
              Trusted NGOs • Real-time tracking • Fundraising support
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={IMGS.hero}
                className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300"
                alt="hero"
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* STATS + QUICK ACTIONS - ORIGINAL */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto px-4 py-8"
      >
        {/* 3 Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 p-8 text-center"
            >
              <div className="text-3xl font-bold text-pink-600">{stat.value}</div>
              <div className="text-sm text-gray-600 mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick Report + Map - 2 Column Layout */}
        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          {/* Quick Report Card */}
          <motion.div
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 p-8"
          >
            <h3 className="font-semibold text-lg mb-4">Quick report</h3>
            <p className="text-sm text-gray-600 mb-4">
              Upload a photo and location to notify nearby NGOs instantly.
            </p>
            <Link
              to="/report"
              className="inline-flex bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Report an animal
            </Link>
          </motion.div>

          {/* Live Map */}
          <motion.div
            initial={{ x: 20 }}
            animate={{ x: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100 h-80 overflow-hidden"
          >
            <MapHybrid markers={HOME_MARKERS} />
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}

export default Home;
