import React, { useState } from 'react';
import { Layers, Sparkles, CheckCircle2, ArrowRight, Eye, Split, Image as ImageIcon, Map as MapIcon, Sliders, Check } from 'lucide-react';
import MapView from './MapView';
import { DEMO_PARCELS } from '../data/demoGeoJSON';
import { DEMO_BUILDINGS } from '../data/demoBuildings';
import { DEMO_ROADS } from '../data/demoRoads';

export default function BeforeAfterComparison() {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0 - 100
  const [mode, setMode] = useState('slider'); // 'slider' | 'side-by-side'

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
            <Sparkles size={14} />
            <span>Computer Vision Delineation Audit</span>
            <span>•</span>
            <span className="text-amber-600 font-bold">Core Feature</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Before vs. After: Raw Drone Imagery → Cadastral GIS Map
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Visualize how unstructured RGB raster pixels are converted into topologically closed vector polygons with attribute intelligence.
          </p>
        </div>

        {/* View Mode Toggle & Presets */}
        <div className="flex flex-wrap items-center gap-2">
          {mode === 'slider' && (
            <div className="hidden md:flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200 text-xs">
              <button
                onClick={() => setSliderPos(100)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  sliderPos === 100 ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                100% Raw
              </button>
              <button
                onClick={() => setSliderPos(50)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  sliderPos === 50 ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                50 / 50 Split
              </button>
              <button
                onClick={() => setSliderPos(0)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  sliderPos === 0 ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                100% Vector
              </button>
            </div>
          )}

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setMode('slider')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                mode === 'slider'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Split size={14} /> Split Swipe
            </button>
            <button
              onClick={() => setMode('side-by-side')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                mode === 'side-by-side'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers size={14} /> Side-by-Side
            </button>
          </div>
        </div>
      </div>

      {/* Comparison View Area */}
      {mode === 'slider' ? (
        <div className="space-y-3">
          {/* Interactive Split Slider Container */}
          <div className="relative h-[500px] rounded-2xl overflow-hidden border border-slate-300 shadow-inner select-none">
            {/* Underlying "AFTER" Vector Map (Full Width) */}
            <div className="absolute inset-0 z-0">
              <MapView
                parcels={DEMO_PARCELS}
                buildings={DEMO_BUILDINGS}
                roads={DEMO_ROADS}
                layerVisibility={{
                  satellite: true,
                  parcels: true,
                  boundaries: true,
                  buildings: true,
                  roads: true,
                  zones: false,
                }}
                height="100%"
                zoom={16}
                scrollWheelZoom={false}
              />
            </div>

            {/* Overlay "BEFORE" Raw Drone Imagery (Pixel-perfect clipping) */}
            <div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              <MapView
                parcels={null}
                buildings={null}
                roads={null}
                layerVisibility={{
                  satellite: true,
                  parcels: false,
                  boundaries: false,
                  buildings: false,
                  roads: false,
                  zones: false,
                }}
                height="100%"
                zoom={16}
                scrollWheelZoom={false}
              />
            </div>

            {/* Slider Divider Line */}
            <div
              className="absolute top-0 bottom-0 z-20 w-1 bg-white shadow-2xl pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-blue-600 text-white shadow-xl flex items-center justify-center text-xs font-black border-2 border-white pointer-events-auto">
                ↔
              </div>
            </div>

            {/* Range input for drag interaction */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              title="Drag left/right to compare"
            />

            {/* Floating Labels */}
            <div className="absolute top-4 left-4 z-20 pointer-events-none">
              <span className="px-3.5 py-1.5 bg-slate-900/85 backdrop-blur-md text-white text-xs font-bold rounded-xl border border-slate-700 shadow-md flex items-center gap-1.5">
                <ImageIcon size={14} className="text-amber-400" />
                BEFORE: Raw UAV Drone Imagery
              </span>
            </div>

            <div className="absolute top-4 right-4 z-20 pointer-events-none">
              <span className="px-3.5 py-1.5 bg-blue-600/90 backdrop-blur-md text-white text-xs font-bold rounded-xl border border-blue-400 shadow-md flex items-center gap-1.5">
                <MapIcon size={14} className="text-white" />
                AFTER: AI-Generated Cadastral Map
              </span>
            </div>

            {/* Bottom Instruction Pill */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <span className="px-4 py-1.5 bg-slate-900/80 backdrop-blur-md text-slate-200 text-[11px] font-medium rounded-full border border-slate-700 shadow-md">
                Drag slider left ↔ right to compare raw raster vs AI vectorized cadastral boundaries
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Side-by-side Dual Map View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left: Raw Imagery */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <ImageIcon size={14} className="text-amber-600" />
                BEFORE: Raw Aerial Drone Raster
              </h3>
              <span className="text-[10px] text-slate-400 font-mono">0.05m GSD RGB</span>
            </div>
            <div className="h-[400px] rounded-2xl overflow-hidden border border-slate-200">
              <MapView
                parcels={null}
                buildings={null}
                roads={null}
                layerVisibility={{
                  satellite: true,
                  parcels: false,
                  boundaries: false,
                  buildings: false,
                  roads: false,
                  zones: false,
                }}
                height="100%"
                zoom={16}
                scrollWheelZoom={false}
              />
            </div>
          </div>

          {/* Right: AI Cadastral Map */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
                <MapIcon size={14} className="text-blue-600" />
                AFTER: AI-Delineated Cadastral Layers
              </h3>
              <span className="text-[10px] text-emerald-600 font-bold">30 Parcels • 15 Buildings</span>
            </div>
            <div className="h-[400px] rounded-2xl overflow-hidden border border-slate-200">
              <MapView
                parcels={DEMO_PARCELS}
                buildings={DEMO_BUILDINGS}
                roads={DEMO_ROADS}
                layerVisibility={{
                  satellite: true,
                  parcels: true,
                  boundaries: true,
                  buildings: true,
                  roads: true,
                  zones: false,
                }}
                height="100%"
                zoom={16}
                scrollWheelZoom={false}
              />
            </div>
          </div>
        </div>
      )}

      {/* Feature Conversion Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <span>🏢 Buildings</span>
          </div>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            Raw rooftop reflectance converted into 15 structured footprint polygons with floor count and area estimation.
          </p>
        </div>

        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <span>🛣 Roads</span>
          </div>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            Linear asphalt textures extracted into topological centerline vectors defining public access rights-of-way.
          </p>
        </div>

        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <span>🟩 Land Parcels</span>
          </div>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            Diffuse ground land-use identified and segmented into closed property units with unique survey IDs and calculated areas.
          </p>
        </div>

        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <span>📐 Parcel Boundaries</span>
          </div>
          <p className="text-slate-500 text-[11px] leading-relaxed">
            Compound walls and visual fence lines regularized into legal boundary coordinates backed by AI confidence scores.
          </p>
        </div>
      </div>
    </div>
  );
}
