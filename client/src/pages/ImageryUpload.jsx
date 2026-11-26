import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Upload, Sparkles, Image as ImageIcon, CheckCircle2, ArrowRight,
  Info, MapPin, Layers, Cpu, Compass, FileCheck
} from 'lucide-react';
import UploadBox from '../components/UploadBox';

export default function ImageryUpload() {
  const navigate = useNavigate();
  const location = useLocation();
  const passedProject = location.state?.project;

  const [imageMeta, setImageMeta] = useState(null);
  const [isDemo, setIsDemo] = useState(false);

  const handleFileSelect = (file) => {
    setIsDemo(false);
    setImageMeta({
      name: file.name,
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      resolution: '0.08 m/px (Estimated UAV Ortho)',
      location: passedProject?.location || 'Bengaluru, Karnataka',
      ward: passedProject?.ward || 'Ward-42',
      crs: passedProject?.crs || 'EPSG:4326',
      imageType: passedProject?.imageryType || 'Drone Orthomosaic (RGB)',
      status: 'Ready for AI Feature Extraction',
    });
  };

  const handleDemoLoad = (demo) => {
    setIsDemo(true);
    setImageMeta({
      name: demo.name,
      size: demo.size,
      resolution: demo.resolution,
      location: demo.area,
      ward: 'Ward-42 (Urban Core)',
      crs: demo.crs,
      imageType: 'Drone High-Res UAV Orthomosaic',
      status: 'Sample Dataset Loaded — Ready for Analysis',
    });
  };

  const handleStartAnalysis = () => {
    navigate('/analysis', {
      state: {
        imageMeta,
        isDemo,
      },
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8">
      {/* Top Breadcrumb Workflow Bar */}
      <div className="bg-white px-6 py-3.5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700">Workflow:</span>
          <span className="text-slate-400">1. Project Config</span>
          <span className="text-slate-300">→</span>
          <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
            2. Imagery Upload
          </span>
          <span className="text-slate-300">→</span>
          <span>3. AI Analysis</span>
          <span className="text-slate-300">→</span>
          <span>4. Human Validation</span>
          <span className="text-slate-300">→</span>
          <span>5. Export</span>
        </div>

        {isDemo && (
          <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-300 font-bold text-[10px] tracking-wide">
            DEMO DATASET LOADED
          </span>
        )}
      </div>

      {/* Main Upload Box */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Upload Drone or Satellite Imagery</h1>
          <p className="text-xs text-slate-500 mt-1">
            Provide georeferenced orthomosaic raster files or standard UAV aerial imagery for cadastral boundary detection.
          </p>
        </div>

        <UploadBox
          onFileSelect={handleFileSelect}
          onDemoLoad={handleDemoLoad}
        />

        {/* Selected Image Metadata & Aerial Preview */}
        {imageMeta && (
          <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50/50 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck size={18} className="text-emerald-600" />
                <h3 className="font-bold text-slate-800 text-sm">Raster Layer Verified & Georeferenced</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold">
                {imageMeta.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Synthetic Aerial Orthomosaic Visualizer */}
              <div className="md:col-span-1 bg-slate-900 rounded-xl overflow-hidden border border-slate-700 relative h-48 flex items-center justify-center">
                {/* SVG Mock of Aerial Drone Grid */}
                <svg className="w-full h-full opacity-80" viewBox="0 0 200 200">
                  <rect width="200" height="200" fill="#2d3748" />
                  {/* Streets */}
                  <line x1="0" y1="70" x2="200" y2="70" stroke="#718096" strokeWidth="8" />
                  <line x1="0" y1="140" x2="200" y2="140" stroke="#718096" strokeWidth="6" />
                  <line x1="80" y1="0" x2="80" y2="200" stroke="#718096" strokeWidth="7" />
                  <line x1="160" y1="0" x2="160" y2="200" stroke="#4a5568" strokeWidth="5" />
                  {/* Buildings / Rooftops */}
                  <rect x="15" y="15" width="50" height="40" fill="#4a5568" stroke="#cbd5e0" strokeWidth="1" />
                  <rect x="95" y="15" width="50" height="40" fill="#64748b" stroke="#cbd5e0" strokeWidth="1" />
                  <rect x="15" y="85" width="50" height="40" fill="#e2e8f0" stroke="#cbd5e0" strokeWidth="1" />
                  <rect x="95" y="85" width="50" height="40" fill="#cbd5e0" stroke="#cbd5e0" strokeWidth="1" />
                  <rect x="15" y="150" width="50" height="40" fill="#4a5568" stroke="#cbd5e0" strokeWidth="1" />
                  <rect x="95" y="150" width="50" height="40" fill="#64748b" stroke="#cbd5e0" strokeWidth="1" />
                  {/* Flight path line */}
                  <path d="M 20 180 Q 100 100 180 30" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
                </svg>

                <div className="absolute bottom-2 left-2 right-2 bg-slate-900/80 backdrop-blur-sm p-1.5 rounded text-[10px] text-slate-300 flex justify-between">
                  <span>Raster Ortho Preview</span>
                  <span className="text-emerald-400">GSD: 0.05m</span>
                </div>
              </div>

              {/* Metadata Details */}
              <div className="md:col-span-2 grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">File Name</span>
                  <span className="font-semibold text-slate-800 truncate block mt-0.5" title={imageMeta.name}>
                    {imageMeta.name}
                  </span>
                </div>

                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">File Size</span>
                  <span className="font-semibold text-slate-800 block mt-0.5">{imageMeta.size}</span>
                </div>

                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Spatial Resolution</span>
                  <span className="font-semibold text-slate-800 block mt-0.5">{imageMeta.resolution}</span>
                </div>

                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Survey Location</span>
                  <span className="font-semibold text-slate-800 block mt-0.5">{imageMeta.location}</span>
                </div>

                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">CRS Georeference</span>
                  <span className="font-semibold text-slate-800 block mt-0.5">{imageMeta.crs}</span>
                </div>

                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Sensor Mode</span>
                  <span className="font-semibold text-slate-800 block mt-0.5">{imageMeta.imageType}</span>
                </div>
              </div>
            </div>

            {/* Action Button: Start AI Analysis */}
            <div className="pt-3 flex items-center justify-between border-t border-slate-200">
              <div className="text-[11px] text-slate-500">
                Pipeline will execute deep-learning parcel extraction across 7 GIS stages.
              </div>

              <button
                onClick={handleStartAnalysis}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <Cpu size={16} />
                Start AI Analysis
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
