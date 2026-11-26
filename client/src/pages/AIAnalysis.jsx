import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Cpu, CheckCircle2, ArrowRight, Map, ShieldCheck,
  Building, Compass, Layers, AlertCircle, RefreshCw, Eye, Sparkles, FileText, ArrowDown
} from 'lucide-react';
import ProcessingStatus from '../components/ProcessingStatus';
import MapView from '../components/MapView';
import { useAnalysis } from '../context/AnalysisContext';
import { DEMO_PARCELS } from '../data/demoGeoJSON';
import { DEMO_BUILDINGS } from '../data/demoBuildings';
import { DEMO_ROADS } from '../data/demoRoads';

const PIPELINE_STAGES = [
  {
    id: 1,
    name: 'Image Uploaded',
    group: 'RAW IMAGERY',
    description: 'Raw UAV drone / satellite raster received, verified, and stored in geospatial scratch directory.',
    duration: 1200,
  },
  {
    id: 2,
    name: 'Image Preprocessing',
    group: 'AI PREPROCESSING',
    description: 'Band alignment, radiometric calibration, lens distortion correction & georeferencing to EPSG:4326.',
    duration: 1500,
  },
  {
    id: 3,
    name: 'Building Detection',
    group: 'FEATURE DETECTION',
    description: 'Deep neural network (Mask R-CNN / U-Net) segmenting rooftop footprints and structural edges.',
    duration: 1600,
  },
  {
    id: 4,
    name: 'Road Detection',
    group: 'FEATURE DETECTION',
    description: 'Morphological centerline thinning and directional graph extraction identifying road corridors.',
    duration: 1400,
  },
  {
    id: 5,
    name: 'Parcel Boundary Detection',
    group: 'PARCEL EXTRACTION',
    description: 'Voronoi boundary constraint solver delineating parcel edges from physical walls and boundaries.',
    duration: 1800,
  },
  {
    id: 6,
    name: 'Cadastral Feature Extraction',
    group: 'GIS GENERATION',
    description: 'Vector polygonization, topological gap-filling, sliver removal, and geodesic area computation in m².',
    duration: 1500,
  },
  {
    id: 7,
    name: 'GIS Layer Generation',
    group: 'GIS GENERATION',
    description: 'Compiling OGC GeoJSON feature collections, spatial indexing, and UPIN property attribution.',
    duration: 1300,
  },
  {
    id: 8,
    name: 'Analysis Completed',
    group: 'VALIDATED MAP',
    description: 'Cadastral vectors verified. Quality scores and per-parcel AI confidence metrics assigned.',
    duration: 800,
  },
];

// High-level conceptual flow (Requirement 6)
const HIGH_LEVEL_FLOW = [
  { id: 'raw', label: 'RAW IMAGERY', stepIndex: 0 },
  { id: 'pre', label: 'AI PREPROCESSING', stepIndex: 1 },
  { id: 'feat', label: 'FEATURE DETECTION', stepIndex: 2 },
  { id: 'ext', label: 'PARCEL EXTRACTION', stepIndex: 4 },
  { id: 'gis', label: 'GIS GENERATION', stepIndex: 5 },
  { id: 'val', label: 'VALIDATED MAP', stepIndex: 7 },
];

export default function AIAnalysis() {
  const navigate = useNavigate();
  const location = useLocation();
  const { imageMeta } = location.state || {};
  const { completeAnalysis, setIsReportOpen } = useAnalysis();

  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Requirement 2: Visualizable layer toggles for AI detection
  const [activeLayers, setActiveLayers] = useState({
    satellite: true,
    parcels: true,
    boundaries: true,
    buildings: true,
    roads: true,
    zones: false,
  });

  const [selectedParcel, setSelectedParcel] = useState(null);

  useEffect(() => {
    let timer;
    if (currentStageIndex < PIPELINE_STAGES.length - 1) {
      const stage = PIPELINE_STAGES[currentStageIndex];
      timer = setTimeout(() => {
        setCurrentStageIndex((prev) => prev + 1);
      }, stage.duration);
    } else if (currentStageIndex === PIPELINE_STAGES.length - 1 && !isComplete) {
      timer = setTimeout(() => {
        setIsComplete(true);
        // Requirement 7: Update dynamic statistics
        completeAnalysis({
          totalParcels: 1248,
          buildingsDetected: 2436,
          roadSegments: 187,
          avgConfidence: '93.4%',
          processingTime: '02:34',
        });
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [currentStageIndex, isComplete, completeAnalysis]);

  const handleRestart = () => {
    setIsComplete(false);
    setCurrentStageIndex(0);
  };

  const toggleLayer = (key) => {
    setActiveLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
            <Cpu size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              AI Cadastral Extraction Pipeline
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Processing: <span className="font-semibold text-slate-700">{imageMeta?.name || 'bengaluru_ward42_highres_orthomosaic.tif'}</span>
            </p>
          </div>
        </div>

        {isComplete && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleRestart}
              className="px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs flex items-center gap-1.5 transition-colors font-medium"
            >
              <RefreshCw size={13} /> Re-run
            </button>
            <button
              onClick={() => setIsReportOpen(true)}
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <FileText size={13} /> Generate Report
            </button>
            <button
              onClick={() => navigate('/parcel-map')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Map size={13} /> Inspect GIS Map <ArrowRight size={13} />
            </button>
          </div>
        )}
      </div>

      {/* Requirement 6: High-Level Pipeline Flowchart (RAW IMAGERY → VALIDATED MAP) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs overflow-x-auto">
        <div className="flex items-center justify-between min-w-[720px] text-[11px] font-bold">
          {HIGH_LEVEL_FLOW.map((hl, idx) => {
            const isPast = isComplete || currentStageIndex >= hl.stepIndex;
            const isCurrent = !isComplete && currentStageIndex >= hl.stepIndex && (idx === HIGH_LEVEL_FLOW.length - 1 || currentStageIndex < HIGH_LEVEL_FLOW[idx + 1].stepIndex);

            return (
              <React.Fragment key={hl.id}>
                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${
                    isCurrent
                      ? 'bg-blue-50 border-blue-400 text-blue-800 shadow-xs ring-2 ring-blue-100'
                      : isPast
                      ? 'bg-emerald-50/80 border-emerald-200 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${
                    isCurrent ? 'bg-blue-600 animate-ping' : isPast ? 'bg-emerald-600' : 'bg-slate-300'
                  }`} />
                  <span>{hl.label}</span>
                </div>
                {idx < HIGH_LEVEL_FLOW.length - 1 && (
                  <span className={`text-xs ${isPast ? 'text-emerald-500' : 'text-slate-300'}`}>→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Demo Simulation Notice Banner */}
      <div className="p-3.5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl text-xs text-blue-950 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold text-[10px] uppercase tracking-wider">
            Simulated AI Engine
          </span>
          <span>
            Executing 8-stage automated urban feature segmentation calibrated for sub-decimeter UAV drone orthomosaics.
          </span>
        </div>
      </div>

      {/* 8-Stage Sequential Status Component */}
      <ProcessingStatus
        stages={PIPELINE_STAGES}
        currentStageIndex={currentStageIndex}
        isComplete={isComplete}
      />

      {/* AI Detection Visualization (Requirement 2 & 6 Completion Banner) */}
      {isComplete && (
        <div className="bg-white rounded-3xl border border-emerald-200/90 shadow-md p-6 space-y-5 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  AI Analysis Completed Successfully
                </h3>
                <p className="text-xs text-slate-500">
                  Detected cadastral layers rendered over georeferenced aerial orthomosaic.
                </p>
              </div>
            </div>

            {/* Summary Statistics matching Requirement 6 */}
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="text-slate-600">Parcels: <strong className="text-blue-600">1,248</strong></span>
              <span className="text-slate-600">Buildings: <strong className="text-indigo-600">2,436</strong></span>
              <span className="text-slate-600">Roads: <strong className="text-slate-900">187</strong></span>
              <span className="text-slate-600">Avg Confidence: <strong className="text-emerald-600">93.4%</strong></span>
            </div>
          </div>

          {/* Layer Toggle Controls (Requirement 2 & 5) */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs">
            <span className="font-bold text-slate-700 text-xs flex items-center gap-1.5">
              <Layers size={14} className="text-blue-600" />
              Toggle Detected Features:
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => toggleLayer('buildings')}
                className={`px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
                  activeLayers.buildings
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                <span>🏢 Buildings</span>
                <span className={`w-2 h-2 rounded-full ${activeLayers.buildings ? 'bg-white' : 'bg-slate-300'}`}></span>
              </button>

              <button
                onClick={() => toggleLayer('roads')}
                className={`px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
                  activeLayers.roads
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                <span>🛣 Roads</span>
                <span className={`w-2 h-2 rounded-full ${activeLayers.roads ? 'bg-white' : 'bg-slate-300'}`}></span>
              </button>

              <button
                onClick={() => toggleLayer('parcels')}
                className={`px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
                  activeLayers.parcels
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                <span>🟩 Land Parcels</span>
                <span className={`w-2 h-2 rounded-full ${activeLayers.parcels ? 'bg-white' : 'bg-slate-300'}`}></span>
              </button>

              <button
                onClick={() => toggleLayer('boundaries')}
                className={`px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
                  activeLayers.boundaries
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                <span>📐 Boundaries</span>
                <span className={`w-2 h-2 rounded-full ${activeLayers.boundaries ? 'bg-white' : 'bg-slate-300'}`}></span>
              </button>

              <button
                onClick={() => toggleLayer('satellite')}
                className={`px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
                  activeLayers.satellite
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                <span>🛰 Imagery</span>
                <span className={`w-2 h-2 rounded-full ${activeLayers.satellite ? 'bg-white' : 'bg-slate-300'}`}></span>
              </button>
            </div>
          </div>

          {/* Interactive Map Visualizer */}
          <div className="h-96 rounded-2xl overflow-hidden border border-slate-200 relative shadow-inner">
            <MapView
              parcels={DEMO_PARCELS}
              buildings={DEMO_BUILDINGS}
              roads={DEMO_ROADS}
              selectedParcelId={selectedParcel?.id}
              onParcelSelect={(p) => setSelectedParcel(p)}
              layerVisibility={activeLayers}
              height="100%"
              zoom={16}
            />

            {/* Embedded Floating Legend */}
            <div className="absolute bottom-3 left-3 z-[1000] bg-white/90 backdrop-blur-md p-3 rounded-xl border border-slate-200 shadow-md text-[11px] text-slate-700 space-y-1.5">
              <span className="font-bold text-slate-900 block text-[10px] uppercase tracking-wider">
                Detection Map Legend
              </span>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-indigo-600"></span>
                <span>🏢 Buildings Footprints</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-slate-900"></span>
                <span>🛣 Road Centerline Vectors</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-emerald-500/70 border border-emerald-600"></span>
                <span>🟩 Extracted Land Parcels</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-1 bg-blue-600"></span>
                <span>📐 Regularized Boundary Lines</span>
              </div>
            </div>

            {/* Clicked Parcel Mini-Card */}
            {selectedParcel && (
              <div className="absolute top-3 right-3 z-[1000] bg-white p-3 rounded-xl border border-slate-200 shadow-xl text-xs space-y-1 w-60 animate-fade-in">
                <div className="flex items-center justify-between font-bold text-slate-900">
                  <span>Parcel {selectedParcel.id}</span>
                  <span className="text-emerald-600">{selectedParcel.confidence}% Conf</span>
                </div>
                <div className="text-slate-500 text-[11px] space-y-0.5">
                  <div>Area: <strong>{selectedParcel.area} m²</strong></div>
                  <div>Land Use: <strong>{selectedParcel.landUse}</strong></div>
                  <div>Building: <strong>{selectedParcel.building || 'Detected'}</strong></div>
                </div>
                <button
                  onClick={() => navigate('/parcel-map')}
                  className="w-full mt-1 py-1 text-[11px] text-center font-bold text-blue-600 hover:underline"
                >
                  Inspect in Full GIS Workstation →
                </button>
              </div>
            )}
          </div>

          {/* Next Steps Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <span className="text-xs text-slate-500">
              Analysis verified. Proceed to confidence validation or explore the interactive GIS workstation.
            </span>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => navigate('/validation')}
                className="flex-1 sm:flex-initial px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-semibold transition-colors shadow-sm"
              >
                Go to Confidence Validation
              </button>
              <button
                onClick={() => navigate('/parcel-map')}
                className="flex-1 sm:flex-initial px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
              >
                Open Full GIS Map <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
