import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckSquare, ShieldCheck, AlertCircle, CheckCircle2, XCircle,
  Edit3, Map, ArrowRight, Sparkles, Filter, CheckCheck, FileText
} from 'lucide-react';
import ValidationTable from '../components/ValidationTable';
import MapView from '../components/MapView';
import ParcelPopup from '../components/ParcelPopup';
import { useAnalysis } from '../context/AnalysisContext';
import { DEMO_BUILDINGS } from '../data/demoBuildings';
import { DEMO_ROADS } from '../data/demoRoads';
import { DEMO_CADASTRAL_ZONES } from '../data/demoCadastralZones';

export default function ValidationCenter() {
  const navigate = useNavigate();
  const { parcels, selectedParcel, setSelectedParcel, updateParcelStatus, batchApproveHigh, setIsReportOpen } = useAnalysis();
  const [notification, setNotification] = useState('');

  const parcelProps = parcels.features.map(f => f.properties);

  // Stats
  const approvedCount = parcelProps.filter(p => p.status === 'approved').length;
  const pendingCount = parcelProps.filter(p => p.status === 'pending').length;
  const reviewCount = parcelProps.filter(p => p.status === 'review').length;
  const rejectedCount = parcelProps.filter(p => p.status === 'rejected').length;

  const handleUpdateStatus = (id, newStatus) => {
    updateParcelStatus(id, newStatus);
    setNotification(`Parcel ${id} marked as: ${newStatus.toUpperCase()}`);
    setTimeout(() => setNotification(''), 3500);
  };

  const handleBatchApprove = () => {
    batchApproveHigh();
    setNotification('Batch Action: All high-confidence extractions (>90%) approved!');
    setTimeout(() => setNotification(''), 4000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 uppercase tracking-wider mb-1">
            <ShieldCheck size={14} />
            <span>Human-In-The-Loop Validation (HITL)</span>
            <span>•</span>
            <span className="text-slate-400">Cadastral Quality Assurance</span>
          </div>
          <h1 className="text-xl font-black text-slate-900">
            Cadastral Data Table & Validation Center
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit automated polygon delineations, inspect low-confidence boundaries, and sign off official cadastral vectors.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsReportOpen(true)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <FileText size={14} /> Generate Report
          </button>
          <button
            onClick={handleBatchApprove}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <CheckCheck size={15} />
            Approve All High (&gt;90%)
          </button>
          <button
            onClick={() => navigate('/parcel-map')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Map size={14} /> Full GIS Map
          </button>
        </div>
      </div>

      {notification && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 size={16} className="text-emerald-600" />
          {notification}
        </div>
      )}

      {/* 4 Status Metric Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-xl border border-emerald-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Approved</span>
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
          <h3 className="text-2xl font-black text-emerald-700 mt-1">{approvedCount}</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Ready for legal export</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Needs Review</span>
            <AlertCircle size={16} className="text-amber-600" />
          </div>
          <h3 className="text-2xl font-black text-amber-700 mt-1">{reviewCount}</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Field surveyor flagged</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">Pending Audit</span>
            <Filter size={16} className="text-blue-600" />
          </div>
          <h3 className="text-2xl font-black text-blue-700 mt-1">{pendingCount}</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Awaiting human sign-off</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-rose-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-800 uppercase tracking-wider">Rejected</span>
            <XCircle size={16} className="text-rose-600" />
          </div>
          <h3 className="text-2xl font-black text-rose-700 mt-1">{rejectedCount}</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">False boundary / occluded</p>
        </div>
      </div>

      {/* Split Layout: Validation Table + Synchronized Live Mini-Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ValidationTable
            parcels={parcelProps}
            selectedParcelId={selectedParcel?.id}
            onSelectParcel={(p) => setSelectedParcel(p)}
            onApprove={(id) => handleUpdateStatus(id, 'approved')}
            onReject={(id) => handleUpdateStatus(id, 'rejected')}
            onReview={(id) => handleUpdateStatus(id, 'review')}
            onBatchApproveHighConfidence={handleBatchApprove}
          />
        </div>

        {/* Selected Parcel Inspector & Synchronized Map Preview */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Geographic Inspection Preview
              </h3>
              {selectedParcel && (
                <span className="text-xs font-bold text-blue-600">
                  {selectedParcel.id}
                </span>
              )}
            </div>

            <div className="h-64 rounded-xl overflow-hidden border border-slate-200">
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
            <p className="text-[11px] text-slate-400 text-center">
              Selected parcel highlighted in blue with live confidence styling
            </p>
          </div>

          {selectedParcel && (
            <ParcelPopup
              parcel={selectedParcel}
              onClose={() => {}}
              onUpdateStatus={handleUpdateStatus}
              onEditBoundary={() => navigate('/parcel-map')}
            />
          )}
        </div>
      </div>
    </div>
  );
}
