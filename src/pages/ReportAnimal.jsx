import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin } from 'lucide-react';
import { Card } from '../components/ui';
import { MapHybrid } from '../components/map/index.jsx';
import { useLocation } from '../hooks/useLocation';
import { ANIMAL_TYPES } from '../constants/data';

function ReportAnimal() {
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState([]);
  const [desc, setDesc] = useState('');
  const [type, setType] = useState('Injured');
  const { location, setLocation, detectLocation } = useLocation();
  const navigate = useNavigate();

  const handleFiles = (e) => {
    const f = Array.from(e.target.files);
    setFiles(f);
    setPreview(f.map((x) => URL.createObjectURL(x)));
  };

  const submit = () => {
    const id = `PH-${Date.now()}`;
    alert(`Report submitted. Tracking ID: ${id}`);
    navigate('/tracking');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-4 py-8"
    >
      <h1 className="text-3xl font-bold text-pink-600 mb-8 text-center">
        Report an Animal in Distress
      </h1>
      
      <Card className="p-8 shadow-xl">
        {/* File Upload */}
        <label className="block border-2 border-dashed border-pink-300 rounded-xl p-8 text-center cursor-pointer hover:border-pink-400 transition-all">
          <input type="file" multiple onChange={handleFiles} className="hidden" />
          <div className="flex items-center justify-center gap-3">
            <Upload className="w-6 h-6 text-pink-500" />
            <div className="text-sm font-semibold text-gray-700">
              Click to upload photos
            </div>
          </div>
        </label>

        {/* Preview */}
        {preview.length > 0 && (
          <div className="grid grid-cols-2 gap-3 mt-4">
            {preview.map((p, i) => (
              <img
                key={i}
                src={p}
                className="w-full h-32 object-cover rounded-lg hover:scale-105 transition-transform"
                alt="preview"
              />
            ))}
          </div>
        )}

        {/* Form Fields */}
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold block mb-2">Location</label>
            <div className="flex gap-2">
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="flex-1 p-3 rounded-lg border border-gray-300 focus:border-pink-400 focus:outline-none"
                placeholder="Enter location or auto-detect"
              />
              <button
                onClick={detectLocation}
                className="bg-pink-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-pink-600 transition-all"
              >
                Detect
              </button>
            </div>
          </div>

          <div>
            <label className="font-semibold block mb-2">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:border-pink-400"
            >
              {ANIMAL_TYPES.map((typeOption) => (
                <option key={typeOption}>{typeOption}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6">
          <label className="font-semibold block mb-2">Description</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={4}
            className="w-full p-3 rounded-lg border border-gray-300 focus:border-pink-400 resize-vertical"
            placeholder="Describe the situation..."
          />
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={submit}
            className="bg-pink-500 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all"
          >
            Submit Report
          </button>
        </div>
      </Card>

      {/* Map Preview */}
      <Card className="mt-8 p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-pink-500" />
          Map preview
        </h3>
        <div className="h-64 rounded-lg overflow-hidden">
          <MapHybrid center={[12.96, 77.6]} />
        </div>
      </Card>
    </motion.div>
  );
}

export default ReportAnimal;
