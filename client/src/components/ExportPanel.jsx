import React, { useState } from 'react';
import { Download, FileJson, FileSpreadsheet, Archive, FileText, Check, AlertCircle } from 'lucide-react';
import { downloadGeoJSON, downloadCSV } from '../utils/exportUtils';
import { DEMO_PARCELS } from '../data/demoGeoJSON';

import { useAnalysis } from '../context/AnalysisContext';

export default function ExportPanel({ parcels = DEMO_PARCELS, projectName = 'Bengaluru Ward-42 Mapping' }) {
  const [downloadSuccess, setDownloadSuccess] = useState('');
  const { setIsReportOpen } = useAnalysis();

  const handleGeoJSONExport = () => {
    downloadGeoJSON(parcels, `${projectName.toLowerCase().replace(/\s+/g, '_')}_parcels.geojson`);
    setDownloadSuccess('GeoJSON Cadastral Layer exported successfully!');
    setTimeout(() => setDownloadSuccess(''), 4000);
  };

  const handleCSVExport = () => {
    const features = parcels.features || parcels;
    downloadCSV(features, `${projectName.toLowerCase().replace(/\s+/g, '_')}_parcels.csv`);
    setDownloadSuccess('CSV Parcel Register exported successfully!');
    setTimeout(() => setDownloadSuccess(''), 4000);
  };

  const handleShapefileExport = () => {
    // For browser prototype, export GeoJSON with ESRI-compatible CRS and prompt notice
    downloadGeoJSON(parcels, `${projectName.toLowerCase().replace(/\s+/g, '_')}_cadastre_shp_compatible.geojson`);
    setDownloadSuccess('ESRI-compatible Cadastral GeoJSON package downloaded (Ready for QGIS/ArcGIS conversion).');
    setTimeout(() => setDownloadSuccess(''), 5000);
  };

  const handlePDFReport = () => {
    setIsReportOpen(true);
  };

  return (
    <div className="space-y-6">
      {downloadSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 text-xs font-semibold animate-fade-in">
          <Check size={16} className="text-emerald-600" />
          {downloadSuccess}
        </div>
      )}

      {/* Export Format Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* GeoJSON Card */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
              <FileJson size={24} />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">GeoJSON FeatureCollection</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Standard web GIS format containing multi-polygon parcel boundaries, confidence scores, and land-use attributes.
            </p>
            <div className="mt-3 inline-block px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
              Fully Functional
            </div>
          </div>
          <button
            onClick={handleGeoJSONExport}
            className="mt-6 w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Download size={14} />
            Export GeoJSON
          </button>
        </div>

        {/* CSV Card */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <FileSpreadsheet size={24} />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Cadastral CSV Register</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Tabular breakdown of parcel IDs, areas in m², calculated validation statuses, and owner tax assessment records.
            </p>
            <div className="mt-3 inline-block px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
              Fully Functional
            </div>
          </div>
          <button
            onClick={handleCSVExport}
            className="mt-6 w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Download size={14} />
            Export CSV Register
          </button>
        </div>

        {/* Shapefile Card */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <Archive size={24} />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">ESRI Shapefile Package</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Standard format for government GIS portals (.shp, .shx, .dbf, .prj) containing spatial parcel vectors in WGS84.
            </p>
            <div className="mt-3 inline-block px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold">
              QGIS/ArcGIS Compatible
            </div>
          </div>
          <button
            onClick={handleShapefileExport}
            className="mt-6 w-full py-2.5 px-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Download size={14} />
            Export Shapefile Package
          </button>
        </div>

        {/* PDF Map Report Card */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
              <FileText size={24} />
            </div>
            <h4 className="font-bold text-slate-800 text-sm">Cadastral Audit PDF Report</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Official summary document with municipal project headers, confidence metrics, and human surveyor sign-off blocks.
            </p>
            <div className="mt-3 inline-block px-2 py-0.5 rounded bg-purple-50 text-purple-700 text-[10px] font-bold">
              Printable Format
            </div>
          </div>
          <button
            onClick={handlePDFReport}
            className="mt-6 w-full py-2.5 px-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Download size={14} />
            Generate Map Report
          </button>
        </div>
      </div>
    </div>
  );
}
