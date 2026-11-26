import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderKanban, Image as ImageIcon, MapPin, AlertCircle, Plus,
  ArrowRight, ExternalLink, Sparkles, CheckCircle2, Layers, FileText,
  Clock, ShieldCheck, Split, Building, Compass, ArrowDownRight, Check
} from 'lucide-react';
import StatCard from '../components/StatCard';
import MapView from '../components/MapView';
import { useAnalysis } from '../context/AnalysisContext';
import { getProjects } from '../services/api';
import { DEMO_BUILDINGS } from '../data/demoBuildings';
import { DEMO_ROADS } from '../data/demoRoads';
import { DEMO_CADASTRAL_ZONES } from '../data/demoCadastralZones';
import { getStatusBadgeClass, getStatusLabel } from '../utils/exportUtils';

export default function Dashboard() {
  const navigate = useNavigate();
  const { stats, isAnalyzed, parcels, selectedParcel, setSelectedParcel, setIsReportOpen, completeAnalysis } = useAnalysis();
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState('');

  useEffect(() => {
    getProjects()
      .then(({ data }) => setProjects(data.data))
      .catch((error) => {
        setProjectsError(error.response?.data?.message || 'Could not load saved projects.');
      })
      .finally(() => setProjectsLoading(false));
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white p-7 rounded-3xl border border-slate-700/60 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold">
            <Sparkles size={13} /> Urban Planning • Municipal GIS Innovation
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
            AI-Based Automated Urban Parcel Mapping and Cadastral Feature Extraction System using Drone Imagery
          </h1>
          <p className="text-sm font-medium text-blue-300">
            “From Raw Aerial Imagery to Actionable Urban Land Information.”
          </p>
          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
            Autonomous deep learning pipeline converting sub-decimeter UAV drone and satellite orthomosaics into validated cadastral boundaries, structural footprints, and legal land records.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 flex-shrink-0">
          <button
            onClick={() => navigate('/upload')}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-blue-500/20"
          >
            <Sparkles size={16} className="text-amber-300" />
            Launch Demo Dataset
            <ArrowRight size={15} />
          </button>

          <button
            onClick={() => setIsReportOpen(true)}
            className="px-5 py-2.5 bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-slate-700"
          >
            <FileText size={15} className="text-amber-400" />
            Generate Official Report
          </button>
        </div>
      </div>

      {/* Conceptual Workflow Progression Banner (Requirement 12) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs overflow-x-auto">
        <div className="flex items-center justify-between min-w-[700px] text-[11px] font-semibold text-slate-600">
          <div className="flex items-center gap-1.5 text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            Drone/Satellite Imagery
          </div>
          <span className="text-slate-300">→</span>
          <div className="flex items-center gap-1.5 text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
            AI Image Understanding
          </div>
          <span className="text-slate-300">→</span>
          <div className="flex items-center gap-1.5 text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
            Building & Road Detection
          </div>
          <span className="text-slate-300">→</span>
          <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            Parcel Boundary Extraction
          </div>
          <span className="text-slate-300">→</span>
          <div className="flex items-center gap-1.5 text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
            Confidence Validation
          </div>
          <span className="text-slate-300">→</span>
          <div className="flex items-center gap-1.5 text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg font-bold">
            <CheckCircle2 size={13} className="text-emerald-600" />
            Actionable Cadastre
          </div>
        </div>
      </div>

      {/* Dynamic Status / Analysis Indicator */}
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-slate-50 border border-blue-200 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-700">
        <div className="flex items-center gap-2.5">
          <span className={`px-2 py-0.5 rounded font-bold text-[10px] tracking-wide uppercase ${
            isAnalyzed ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white'
          }`}>
            {isAnalyzed ? 'Analysis Active (Live)' : 'Prototype Ready'}
          </span>
          <span>
            {isAnalyzed ? (
              <span>
                <strong>Post-Analysis Cadastre:</strong> Live extraction statistics for the LPU Phagwara demo area.
              </span>
            ) : (
              <span>
                <strong>Pre-Analysis State:</strong> Ready for UAV orthomosaic upload or fast-track demo execution.
              </span>
            )}
          </span>
        </div>

        {!isAnalyzed ? (
          <button
            onClick={() => completeAnalysis()}
            className="text-[11px] font-bold text-blue-700 hover:text-blue-900 underline text-left"
          >
            Simulate Analysis Completion →
          </button>
        ) : (
          <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
            <CheckCircle2 size={13} /> Extraction Metrics Synced
          </span>
        )}
      </div>

      {/* 5 Dynamic Metric Cards (Requirement 7 & 8) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <StatCard
          title="Total Parcels"
          value={stats.totalParcels.toLocaleString()}
          subtitle="Delineated properties"
          icon={MapPin}
          color="blue"
          change="+401"
        />
        <StatCard
          title="Buildings Detected"
          value={stats.buildingsDetected.toLocaleString()}
          subtitle="Rooftop footprints"
          icon={Building}
          color="purple"
          change="+1,016"
        />
        <StatCard
          title="Road Segments"
          value={stats.roadSegments.toLocaleString()}
          subtitle="Centerline network"
          icon={Compass}
          color="amber"
          change="+93"
        />
        <StatCard
          title="Avg Confidence"
          value={stats.avgConfidence}
          subtitle="Geometric precision"
          icon={ShieldCheck}
          color="green"
          change="+11.0%"
        />
        <StatCard
          title="Processing Time"
          value={stats.processingTime}
          subtitle="7-stage pipeline"
          icon={Clock}
          color="red"
        />
      </div>

      {/* Confidence Distribution & Cadastral Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800">Confidence Distribution</span>
            <span className="text-slate-400 text-[11px]">30 Sample Parcels</span>
          </div>
          {/* Visual distribution bar */}
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden flex">
            <div className="bg-emerald-500 h-full" style={{ width: '60%' }} title="High (>90%): 18 parcels" />
            <div className="bg-amber-500 h-full" style={{ width: '27%' }} title="Medium (70-90%): 8 parcels" />
            <div className="bg-rose-500 h-full" style={{ width: '13%' }} title="Low (<70%): 4 parcels" />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> High (60%)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Medium (27%)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500"></span> Low (13%)</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800">Primary Land-Use Breakdown</span>
            <span className="text-slate-400 text-[11px]">LPU Campus</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden flex">
            <div className="bg-blue-500 h-full" style={{ width: '63%' }} title="Residential: 63%" />
            <div className="bg-amber-500 h-full" style={{ width: '20%' }} title="Commercial: 20%" />
            <div className="bg-purple-500 h-full" style={{ width: '17%' }} title="Mixed / Open: 17%" />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Residential (63%)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Commercial (20%)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Other (17%)</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400">Quick Navigation</span>
            <h4 className="font-bold text-slate-800 text-xs mt-0.5">Before vs After Comparison</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Interactive swipe slider tool</p>
          </div>
          <button
            onClick={() => navigate('/comparison')}
            className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
          >
            <Split size={14} /> Open Split <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* Interactive Map Preview Section */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Layers size={16} className="text-blue-600" />
              Demo Cadastral Map: LPU Campus, Phagwara, Punjab
            </h3>
            <p className="text-xs text-slate-500">
              Sample parcel geometry with buildings and roads; newly created project imagery is not shown on this map yet.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/parcel-map')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              Open Full GIS Workstation <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Small Map View Container */}
        <div className="h-72 w-full rounded-xl overflow-hidden border border-slate-200">
          <MapView
            parcels={parcels}
            buildings={DEMO_BUILDINGS}
            roads={DEMO_ROADS}
            zones={DEMO_CADASTRAL_ZONES}
            selectedParcelId={selectedParcel?.id}
            onParcelSelect={(p) => setSelectedParcel(p)}
            height="100%"
            zoom={16}
          />
        </div>

        {/* Selected Parcel Bar on Map */}
        {selectedParcel && (
          <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-bold text-blue-900">Parcel {selectedParcel.id}</span>
              <span className="text-slate-600">Area: <strong>{selectedParcel.area} m²</strong></span>
              <span className="text-slate-600">Confidence: <strong>{selectedParcel.confidence}%</strong></span>
              <span className="text-slate-600">Land Use: <strong>{selectedParcel.landUse}</strong></span>
              <span className="text-slate-600">Building: <strong>{selectedParcel.building || 'Detected'}</strong></span>
            </div>
            <button
              onClick={() => navigate('/validation')}
              className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
            >
              Verify in Validation Center →
            </button>
          </div>
        )}
      </div>

      {/* Recent Mapping Projects Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Recent Cadastral Mapping Campaigns</h3>
            <p className="text-xs text-slate-500">Overview of recent survey packages and automated extraction runs</p>
          </div>
          <button
            onClick={() => navigate('/history')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            View All Records <ArrowRight size={14} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Project Name</th>
                <th className="py-3 px-4">Location / Area</th>
                <th className="py-3 px-4">Imagery Type</th>
                <th className="py-3 px-4">Parcels</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projectsLoading && (
                <tr><td colSpan={7} className="px-4 py-6 text-center text-slate-500">Loading saved projects...</td></tr>
              )}
              {!projectsLoading && projectsError && (
                <tr><td colSpan={7} role="alert" className="px-4 py-6 text-center text-rose-600">{projectsError}</td></tr>
              )}
              {!projectsLoading && !projectsError && projects.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-6 text-center text-slate-500">No projects saved yet.</td></tr>
              )}
              {!projectsLoading && !projectsError && projects.map((proj) => (
                <tr key={proj.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-slate-900">
                    {proj.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {proj.location} ({proj.area})
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-medium text-slate-700 text-[11px]">
                      {proj.imageryType}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    {proj.parcels}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadgeClass(proj.status)}`}>
                      {getStatusLabel(proj.status)}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {proj.date}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => navigate('/parcel-map')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
                    >
                      View Map <ExternalLink size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
