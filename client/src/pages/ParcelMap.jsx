import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Layers, CheckSquare, Eye, Download, Info, ZoomIn, ZoomOut,
  Sparkles, CheckCircle2, AlertCircle, XCircle, Edit3, Shield, RotateCcw,
  FileText, Split, Map as MapIcon
} from 'lucide-react';
import MapView from '../components/MapView';
import ParcelPopup from '../components/ParcelPopup';
import BeforeAfterComparison from '../components/BeforeAfterComparison';
import { useAnalysis } from '../context/AnalysisContext';
import { DEMO_BUILDINGS } from '../data/demoBuildings';
import { DEMO_ROADS } from '../data/demoRoads';
import { DEMO_CADASTRAL_ZONES } from '../data/demoCadastralZones';

export default function ParcelMap() {
  const navigate = useNavigate();
  const { parcels, selectedParcel, setSelectedParcel, updateParcelStatus, setIsReportOpen } = useAnalysis();

  const [activeTab, setActiveTab] = useState('map'); // 'map' | 'comparison'
  const [isEditingBoundary, setIsEditingBoundary] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Requirement 5: Professional layer-control system
  const [layers, setLayers] = useState({
    satellite: false,
    parcels: true,
    boundaries: true,
    buildings: true,
    roads: true,
    zones: false,
  });

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleUpdateStatus = (id, newStatus) => {
    updateParcelStatus(id, newStatus);
    setToastMessage(`Parcel ${id} marked as ${newStatus.toUpperCase()}`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleEditBoundary = (parcel) => {
    setIsEditingBoundary(true);
    setToastMessage(`Vertex Editing Mode Active for Parcel ${parcel.id}. Click map vertices to adjust boundary.`);
    setTimeout(() => setToastMessage(''), 4500);
  };

  return (
    <div className="h-[calc(100vh-5.5rem)] flex flex-col space-y-3 pb-2">
      {/* Top GIS Toolbar */}
      <div className="bg-white px-5 py-3 rounded-2xl border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
            GIS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold text-slate-800">
                Interactive Cadastral GIS Workstation
              </h1>
              <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-bold">
                LPU Campus, Phagwara, Punjab
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                EPSG:4326
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Multi-layer vector workstation with automated parcel boundaries, structures & revenue zones
            </p>
          </div>
        </div>

        {/* View Tabs & Action Controls */}
        <div className="flex items-center gap-2">
          {toastMessage && (
            <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 animate-fade-in">
              {toastMessage}
            </span>
          )}

          {isEditingBoundary && (
            <button
              onClick={() => setIsEditingBoundary(false)}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors shadow-sm animate-pulse"
            >
              <CheckCircle2 size={13} /> Finish Vertex Edit
            </button>
          )}

          {/* Tab Switcher: GIS Map vs Before/After Comparison */}
          <div className="flex items-center p-1 bg-slate-100 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-3 py-1 rounded-lg flex items-center gap-1 transition-all ${
                activeTab === 'map'
                  ? 'bg-white text-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapIcon size={13} /> Cadastral Map
            </button>
            <button
              onClick={() => setActiveTab('comparison')}
              className={`px-3 py-1 rounded-lg flex items-center gap-1 transition-all ${
                activeTab === 'comparison'
                  ? 'bg-white text-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Split size={13} /> Before vs. After
            </button>
          </div>

          <button
            onClick={() => setIsReportOpen(true)}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <FileText size={13} /> Generate Report
          </button>

          <button
            onClick={() => navigate('/validation')}
            className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <CheckSquare size={13} className="text-amber-600" />
            Validation
          </button>

          <button
            onClick={() => navigate('/export')}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Download size={13} />
            Export Data
          </button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      {activeTab === 'comparison' ? (
        <div className="flex-1 overflow-y-auto">
          <BeforeAfterComparison />
        </div>
      ) : (
        <div className="flex-1 flex gap-3 overflow-hidden min-h-0">
          {/* Left Side: Professional Layer Control Panel (Requirement 5) */}
          <div className="w-64 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 flex flex-col justify-between overflow-y-auto hidden md:flex">
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers size={14} className="text-blue-600" />
                  GIS Layer Controls
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Toggle cadastral layers on/off</p>
              </div>

              {/* Requirement 5 Layer Checkboxes */}
              <div className="space-y-2 text-xs">
                {/* 1. Satellite / Base Map */}
                <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={layers.satellite}
                      onChange={() => toggleLayer('satellite')}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800">Satellite Basemap</span>
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">Esri</span>
                </label>

                {/* 2. Parcel Boundaries (Stroke) */}
                <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={layers.boundaries}
                      onChange={() => toggleLayer('boundaries')}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800">📐 Parcel Boundaries</span>
                  </div>
                  <span className="w-3 h-1 bg-emerald-600 rounded"></span>
                </label>

                {/* 3. Land Parcels (Fill) */}
                <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={layers.parcels}
                      onChange={() => toggleLayer('parcels')}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800">🟩 Land Parcels</span>
                  </div>
                  <span className="w-3 h-3 rounded bg-emerald-500/70 border border-emerald-600"></span>
                </label>

                {/* 4. Buildings */}
                <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={layers.buildings}
                      onChange={() => toggleLayer('buildings')}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800">🏢 Buildings</span>
                  </div>
                  <span className="w-3 h-3 rounded bg-indigo-600"></span>
                </label>

                {/* 5. Roads */}
                <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={layers.roads}
                      onChange={() => toggleLayer('roads')}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800">🛣 Roads</span>
                  </div>
                  <span className="w-3 h-3 rounded bg-slate-900"></span>
                </label>

                {/* 6. Cadastral Zones */}
                <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={layers.zones}
                      onChange={() => toggleLayer('zones')}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800">🌐 Cadastral Zones</span>
                  </div>
                  <span className="w-3 h-3 rounded border border-dashed border-blue-600 bg-blue-100"></span>
                </label>
              </div>

              {/* Map Legend */}
              <div className="border-t border-slate-100 pt-3 space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Confidence Color Scale
                </h4>
                <div className="space-y-1.5 text-[11px] text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-emerald-500/60 border border-emerald-600"></span>
                    <span>High Confidence (&gt;90%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-amber-500/60 border border-amber-600"></span>
                    <span>Medium (70–90%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-rose-500/60 border border-rose-600 border-dashed"></span>
                    <span>Low (&lt;70%) — Manual Verify</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-blue-500/80 border border-blue-700"></span>
                    <span>Selected / Active Parcel</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-[11px] text-slate-500">
              <span className="font-semibold text-slate-700 block mb-0.5">Quick Guide:</span>
              Click any polygon to view properties or switch to <strong>Before vs After</strong> tab above to view the raw imagery split.
            </div>
          </div>

          {/* Center: Full-Screen Interactive Leaflet Map */}
          <div className="flex-1 relative rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white">
            <MapView
              parcels={parcels}
              buildings={DEMO_BUILDINGS}
              roads={DEMO_ROADS}
              zones={DEMO_CADASTRAL_ZONES}
              selectedParcelId={selectedParcel?.id}
              onParcelSelect={(p) => setSelectedParcel(p)}
              layerVisibility={layers}
              height="100%"
              zoom={16}
            />

            {/* Right Floating Popup / Inspector Drawer */}
            {selectedParcel && (
              <div className="absolute top-4 right-4 z-[1000]">
                <ParcelPopup
                  parcel={selectedParcel}
                  onClose={() => setSelectedParcel(null)}
                  onUpdateStatus={handleUpdateStatus}
                  onEditBoundary={handleEditBoundary}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
