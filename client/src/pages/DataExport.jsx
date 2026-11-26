import React from 'react';
import { Download, FileJson, FileSpreadsheet, Archive, FileText, CheckCircle2, Shield } from 'lucide-react';
import ExportPanel from '../components/ExportPanel';
import { DEMO_PARCELS } from '../data/demoGeoJSON';

export default function DataExport() {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
            <Download size={14} />
            <span>Cadastral Data Dissemination</span>
            <span>•</span>
            <span className="text-slate-400">Open Geospatial Consortium (OGC) Standards</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Export Cadastral Parcels & Spatial Layers
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Download verified parcel vectors, building footprints, and attribute tables for GIS software (QGIS, ArcGIS) and municipal land records.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold whitespace-nowrap">
          30 Extracted Parcels Ready
        </span>
      </div>

      {/* Project Meta Bar */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Current Project</span>
          <span className="font-semibold text-white">Bengaluru North Ward Survey</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Revenue Boundary</span>
          <span className="font-semibold text-white">Ward-42, BBMP Zone</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Reference System</span>
          <span className="font-semibold text-white">EPSG:4326 (WGS 84)</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Audit Status</span>
          <span className="font-semibold text-emerald-400">Human Surveyor Verified</span>
        </div>
      </div>

      {/* Main Export Panel with Cards & Triggers */}
      <ExportPanel
        parcels={DEMO_PARCELS}
        projectName="Bengaluru_Ward42_Cadastral"
      />

      {/* Compliance / Interoperability Notice */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3 text-xs text-slate-600">
        <div className="flex items-center gap-2 font-bold text-slate-800">
          <Shield size={16} className="text-blue-600" />
          <span>Interoperability & Cadastral Compliance Standards</span>
        </div>
        <p className="leading-relaxed text-slate-500">
          Exported geospatial datasets conform to ISO 19152 Land Administration Domain Model (LADM) and the Survey of India SVAMITVA digital land recording schema. Vector polygons preserve unique property identification numbers (UPIN/ULPIN), calculated geodesic areas, vertex coordinates, and AI confidence metadata.
        </p>
      </div>
    </div>
  );
}
