import React from 'react';
import {
  Compass, Cpu, Layers, ShieldCheck, CheckCircle2,
  FileCheck, Map, ArrowDown, Sparkles, BookOpen, Terminal, Code, ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  // Exact 7-step concept sequence specified in Requirement 12
  const conceptSteps = [
    {
      title: 'Drone/Satellite Imagery',
      desc: 'High-resolution georeferenced orthomosaics (UAV RGB / Multispectral / WorldView) capturing sub-decimeter surface details.',
      badge: 'Data Acquisition',
      color: 'bg-blue-600',
    },
    {
      title: 'AI-Based Image Understanding',
      desc: 'Multi-scale semantic segmentation networks (DeepLabV3+, HRNet, U-Net) isolating built-up surfaces, vegetation, and ground reflectance.',
      badge: 'Computer Vision',
      color: 'bg-indigo-600',
    },
    {
      title: 'Building + Road Detection',
      desc: 'Instance segmentation extracting rooftop footprints, structural parapets, and morphological road network centerlines.',
      badge: 'Feature Extraction',
      color: 'bg-purple-600',
    },
    {
      title: 'Automated Parcel Boundary Extraction',
      desc: 'Voronoi tessellation and geometric constraint solvers regularizing property boundary walls into clean, closed cadastral polygons.',
      badge: 'Boundary Solvers',
      color: 'bg-teal-600',
    },
    {
      title: 'GIS Layer Generation',
      desc: 'Vector topology correction (eliminating slivers, overlaps), CRS projection into EPSG:4326, and unique property identification (UPIN).',
      badge: 'Geospatial Standards',
      color: 'bg-emerald-600',
    },
    {
      title: 'Confidence-Based Validation',
      desc: 'Human-in-the-loop audit system scoring each polygon boundary with geometric precision metrics (>90%, 70–90%, <70%).',
      badge: 'Quality Assurance',
      color: 'bg-amber-600',
    },
    {
      title: 'Actionable Urban Land Information',
      desc: 'Legal cadastral registers, interoperable GeoJSON/Shapefile layers, and certified municipal reports ready for revenue governance.',
      badge: 'Decision Support',
      color: 'bg-slate-900',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-14">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white p-8 rounded-3xl shadow-lg space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold">
          <Sparkles size={14} /> Urban Planning Parcel Mapping Platform
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
          AI-Based Automated Urban Parcel Mapping and Cadastral Feature Extraction System using Drone Imagery
        </h1>
        <p className="text-sm font-semibold text-blue-300">
          “From Raw Aerial Imagery to Actionable Urban Land Information.”
        </p>
        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
          A hybrid enterprise platform merging{' '}
          <span className="text-blue-400 font-semibold">Computer Vision</span> +{' '}
          <span className="text-indigo-400 font-semibold">AI/ML</span> +{' '}
          <span className="text-emerald-400 font-semibold">GIS</span> +{' '}
          <span className="text-amber-400 font-semibold">Human Validation</span> to accelerate national land record modernization, property tax surveying, and urban planning.
        </p>

        <div className="pt-2 flex items-center gap-3">
          <button
            onClick={() => navigate('/upload')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md"
          >
            Launch Prototype Demo <ArrowRight size={14} />
          </button>
          <button
            onClick={() => navigate('/comparison')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-all border border-slate-700"
          >
            View Before vs. After
          </button>
        </div>
      </div>

      {/* Core Methodology Pipeline matching Requirement 12 */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Compass size={20} className="text-blue-600" />
            Core Cadastral Modernization Workflow
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            How raw UAV aerial drone and satellite imagery is transformed into actionable municipal land information.
          </p>
        </div>

        {/* 7-Step Vertical Flow with connecting lines */}
        <div className="space-y-3 relative">
          {conceptSteps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:shadow-xs transition-all">
              <div className={`w-8 h-8 rounded-xl ${step.color} text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 shadow-xs`}>
                0{idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                  <h3 className="font-bold text-slate-800 text-sm">{step.title}</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                    {step.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Architecture & Phase 2 Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
            <Cpu size={18} className="text-blue-600" />
            <h3>Platform Technology Stack</h3>
          </div>
          <ul className="space-y-2 text-xs text-slate-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span><strong>Frontend:</strong> React 18, Vite, Tailwind CSS, Leaflet.js, React-Leaflet</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span><strong>Backend:</strong> Node.js, Express.js REST API with CORS and Multer upload</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span><strong>Spatial Data:</strong> OGC GeoJSON, EPSG:4326 (WGS 84), vector GIS indexing</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span><strong>Design Style:</strong> Enterprise government geospatial platform dashboard</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
            <Terminal size={18} className="text-indigo-600" />
            <h3>Phase 2: Python AI Microservice Architecture</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            The system backend is built with modular REST controllers designed to connect to an asynchronous Python AI inference service (FastAPI + PyTorch / GDAL / Shapely / GeoPandas) running GPU-accelerated orthomosaic vectorization.
          </p>
          <div className="p-3 bg-slate-900 text-slate-300 rounded-xl font-mono text-[11px] overflow-x-auto">
            POST /api/analysis/start → PyTorch Model Engine → GDAL Polygonize → GeoJSON Vector Layer
          </div>
        </div>
      </div>
    </div>
  );
}
