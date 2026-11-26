import React from 'react';
import { X, CheckCircle2, XCircle, AlertCircle, Edit3, ShieldCheck, Ruler, Home, Building, Check, Sparkles } from 'lucide-react';
import { getConfidenceBadgeClass, getStatusBadgeClass, getStatusLabel, formatArea } from '../utils/exportUtils';

export default function ParcelPopup({
  parcel,
  onClose,
  onUpdateStatus,
  onEditBoundary,
}) {
  if (!parcel) return null;

  const isLowConfidence = parcel.confidence < 70;

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden w-80 sm:w-96 flex flex-col animate-fade-in text-slate-800">
      {/* Header */}
      <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center font-black text-xs shadow-sm">
            GIS
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-bold text-sm text-white">Parcel ID: {parcel.id}</h4>
              <span className="text-[10px] px-1.5 py-0.2 bg-slate-800 border border-slate-700 text-slate-300 rounded">
                {parcel.surveyNo || 'SY-4200'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{parcel.ward || 'Ward-42'} • {parcel.zone || 'Zone-A'}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      <div className="p-4 space-y-3.5 text-xs">
        {/* Low confidence warning banner */}
        {isLowConfidence && (
          <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center gap-2 font-semibold text-[11px]">
            <AlertCircle size={15} className="text-rose-600 flex-shrink-0" />
            <span>Requires Manual Verification (Low AI Confidence &lt;70%)</span>
          </div>
        )}

        {/* Highlighted Key Attributes Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Area */}
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Area</span>
            <span className="text-sm font-bold text-slate-900 mt-0.5 block">
              {formatArea(parcel.area)}
            </span>
          </div>

          {/* Land Use */}
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Land Use</span>
            <span className="text-sm font-bold text-slate-900 mt-0.5 block">
              {parcel.landUse || 'Residential'}
            </span>
          </div>

          {/* Building Presence */}
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Building</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`w-2 h-2 rounded-full ${parcel.building === 'Detected' ? 'bg-indigo-600' : 'bg-slate-400'}`}></span>
              <span className="text-xs font-bold text-slate-900">
                {parcel.building || 'Detected'}
              </span>
            </div>
          </div>

          {/* Confidence Score */}
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Confidence</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`px-2 py-0.5 rounded-full text-xs font-black ${getConfidenceBadgeClass(parcel.confidence)}`}>
                {parcel.confidence}%
              </span>
            </div>
          </div>
        </div>

        {/* Ownership & Revenue Meta */}
        <div className="bg-slate-50/70 p-3 rounded-xl border border-slate-200/70 space-y-1.5">
          <div className="flex justify-between">
            <span className="text-slate-500">Registered Owner:</span>
            <span className="font-semibold text-slate-800">{parcel.owner || 'Unassigned / Govt'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Validation Status:</span>
            <span className={`px-2 py-0.2 rounded-full font-bold text-[10px] ${getStatusBadgeClass(parcel.status)}`}>
              {getStatusLabel(parcel.status)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">CRS Georeference:</span>
            <span className="font-mono text-slate-700">EPSG:4326 (WGS 84)</span>
          </div>
        </div>

        {/* Human-in-the-Loop Validation Actions */}
        <div className="pt-2 border-t border-slate-100">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Human Surveyor Sign-Off Actions
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => onUpdateStatus && onUpdateStatus(parcel.id, 'approved')}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all text-xs font-bold ${
                parcel.status === 'approved'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200'
              }`}
            >
              <CheckCircle2 size={15} className="mb-0.5" />
              Approve
            </button>

            <button
              onClick={() => onUpdateStatus && onUpdateStatus(parcel.id, 'review')}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all text-xs font-bold ${
                parcel.status === 'review'
                  ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                  : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200'
              }`}
            >
              <AlertCircle size={15} className="mb-0.5" />
              Review
            </button>

            <button
              onClick={() => onUpdateStatus && onUpdateStatus(parcel.id, 'rejected')}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all text-xs font-bold ${
                parcel.status === 'rejected'
                  ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border-rose-200'
              }`}
            >
              <XCircle size={15} className="mb-0.5" />
              Reject
            </button>
          </div>

          <button
            onClick={() => onEditBoundary && onEditBoundary(parcel)}
            className="w-full mt-2.5 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
          >
            <Edit3 size={13} />
            Edit Boundary (GIS Vertex Tool)
          </button>
        </div>
      </div>
    </div>
  );
}
