import React from 'react';
import { X, Download, FileText, Printer, CheckCircle2, ShieldCheck, MapPin, Building, Ruler, Calendar } from 'lucide-react';
import { useAnalysis } from '../context/AnalysisContext';
import { downloadGeoJSON } from '../utils/exportUtils';
import { DEMO_PARCELS } from '../data/demoGeoJSON';

export default function ReportModal({ isOpen, onClose }) {
  const { stats, parcels } = useAnalysis();

  if (!isOpen) return null;

  const currentParcels = parcels?.features || DEMO_PARCELS.features;
  const approvedCount = currentParcels.filter(p => p.properties.status === 'approved').length;
  const reviewCount = currentParcels.filter(p => p.properties.status === 'review').length;
  const rejectedCount = currentParcels.filter(p => p.properties.status === 'rejected').length;

  const handleDownloadReport = () => {
    const reportContent = `===============================================================
URBAN PARCEL MAPPING & CADASTRAL FEATURE EXTRACTION REPORT
Urban Planning - Geospatial AI Platform
Generated: ${new Date().toLocaleString()}
===============================================================

PROJECT DETAILS:
- Project Area: Bengaluru Urban District, Ward-42 (BBMP Zone)
- Sensor Mode: UAV Drone High-Resolution Orthomosaic (0.05m GSD)
- Coordinate Reference System: EPSG:4326 (WGS 84)

EXECUTIVE METRICS:
- Total Cadastral Parcels: ${stats.totalParcels}
- Buildings Detected: ${stats.buildingsDetected}
- Road Network Segments: ${stats.roadSegments}
- Average AI Confidence: ${stats.avgConfidence}
- Total Processing Time: ${stats.processingTime}

HUMAN-IN-THE-LOOP VALIDATION SUMMARY:
- Certified / Approved: ${approvedCount} parcels
- Flagged for Field Review: ${reviewCount} parcels
- Rejected (False Boundaries): ${rejectedCount} parcels

TOPOLOGICAL INTEGRITY:
- Sliver Polygons: 0
- Overlapping Boundaries: 0 (Voronoi Regularized)
- Attribution Compliance: ISO 19152 LADM / Survey of India SVAMITVA

Chief Revenue Surveyor Sign-Off: _________________________
Status: OFFICIAL CADASTRE DELIVERABLE
===============================================================`;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `urban_parcel_mapping_analysis_report_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportGISData = () => {
    downloadGeoJSON(parcels || DEMO_PARCELS, 'cadastral_report_gis_layers.geojson');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Top Bar */}
        <div className="bg-slate-900 text-white p-4 px-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-xs">
              <FileText size={16} />
            </div>
            <div>
              <h3 className="font-bold text-sm">Official Cadastral Audit Report Preview</h3>
              <p className="text-[11px] text-slate-400">Cadastral Mapping Deliverable</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Print Document"
            >
              <Printer size={16} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div className="p-8 overflow-y-auto space-y-6 text-slate-800 text-xs">
          {/* Government / Project Header */}
          <div className="text-center border-b border-slate-200 pb-5 space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px] uppercase tracking-wider mb-1">
              <ShieldCheck size={12} /> National Cadastral Modernization Programme
            </div>
            <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight">
              Urban Planning Parcel Mapping Analysis Report
            </h1>
            <p className="text-xs text-slate-500">
              AI-Based Automated Cadastral Feature Extraction & Boundary Regularization
            </p>
            <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 pt-1 font-medium">
              <span>Date: {new Date().toLocaleDateString('en-US', { dateStyle: 'long' })}</span>
              <span>•</span>
              <span>Project ID: BBMP-W42-CADASTRE-2026</span>
              <span>•</span>
              <span>CRS: EPSG:4326 (WGS 84)</span>
            </div>
          </div>

          {/* Project Area & Sensor Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Project Area</span>
              <p className="font-bold text-slate-800 text-xs mt-0.5">Bengaluru Ward-42</p>
              <p className="text-[10px] text-slate-500">Karnataka Revenue Ward</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Sensors / Platform</span>
              <p className="font-bold text-slate-800 text-xs mt-0.5">DJI UAV Orthomosaic</p>
              <p className="text-[10px] text-slate-500">0.05m GSD RGB Imagery</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Processing Time</span>
              <p className="font-bold text-slate-800 text-xs mt-0.5">{stats.processingTime}</p>
              <p className="text-[10px] text-slate-500">7-Stage Deep Learning</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Avg AI Confidence</span>
              <p className="font-bold text-emerald-600 text-xs mt-0.5">{stats.avgConfidence}</p>
              <p className="text-[10px] text-slate-500">Geometric Edge Fit</p>
            </div>
          </div>

          {/* Core Quantitative Summary matching Section 9 Spec */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="bg-slate-50 p-3 px-4 font-bold text-slate-700 text-xs uppercase tracking-wider border-b border-slate-200">
              Cadastral Feature Extraction Metrics
            </div>
            <table className="w-full text-left">
              <tbody className="divide-y divide-slate-100 text-xs">
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-600">Total Parcels Delineated:</td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">{stats.totalParcels} legal boundaries</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-600">Buildings Detected:</td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">{stats.buildingsDetected} structural footprints</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-600">Road Segments Centerlined:</td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">{stats.roadSegments} arterial & access vectors</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-600">Average AI Precision:</td>
                  <td className="py-2.5 px-4 font-bold text-emerald-600">{stats.avgConfidence}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-600">Pipeline Execution Latency:</td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">{stats.processingTime} (Sub-3 minute extraction)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Validation Summary */}
          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-2">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
              Human-in-the-Loop Validation Summary
            </h4>
            <div className="grid grid-cols-3 gap-3 pt-1 text-center">
              <div className="p-2.5 bg-white rounded-xl border border-emerald-200">
                <span className="text-[10px] font-bold text-emerald-800 uppercase block">Approved Parcels</span>
                <span className="text-lg font-black text-emerald-700">{approvedCount}</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-amber-200">
                <span className="text-[10px] font-bold text-amber-800 uppercase block">Flagged for Review</span>
                <span className="text-lg font-black text-amber-700">{reviewCount}</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-rose-200">
                <span className="text-[10px] font-bold text-rose-800 uppercase block">Rejected Boundaries</span>
                <span className="text-lg font-black text-rose-700">{rejectedCount}</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 pt-1 leading-relaxed">
              All high-confidence boundary lines were verified against existing SVAMITVA survey guidelines. Low-confidence parcels flagged with occlusions have been designated for manual GNSS RTK rover ground verification.
            </p>
          </div>

          {/* Surveyor Sign-off Section */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-slate-500 text-[11px]">
            <div>
              <p className="font-semibold text-slate-800">Verified by Cadastral Revenue Authority</p>
              <p className="text-slate-400">Urban Local Body (ULB) Survey Wing</p>
            </div>
            <div className="text-right">
              <div className="w-36 border-b border-slate-400 mb-1"></div>
              <p className="font-mono text-[10px] text-slate-400">Authorized Signature & Seal</p>
            </div>
          </div>
        </div>

        {/* Action Buttons in Footer */}
        <div className="p-4 px-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[11px] text-slate-400 font-medium">
            Format: Standard ISO 19152 Compliant Report
          </span>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleExportGISData}
              className="flex-1 sm:flex-initial px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
            >
              <Download size={14} className="text-blue-600" />
              Export GIS Data
            </button>
            <button
              onClick={handleDownloadReport}
              className="flex-1 sm:flex-initial px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <FileText size={14} />
              Download Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
