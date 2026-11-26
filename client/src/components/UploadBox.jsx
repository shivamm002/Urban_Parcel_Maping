import React, { useState, useRef } from 'react';
import { UploadCloud, FileImage, Sparkles, Check, AlertTriangle, Layers } from 'lucide-react';

export default function UploadBox({ onFileSelect, onDemoLoad, isLoading = false }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    setSelectedFile(file);
    if (onFileSelect) {
      onFileSelect(file);
    }
  };

  const handleDemoClick = () => {
    const demoInfo = {
      name: 'bengaluru_ward42_highres_orthomosaic.tif',
      size: '142.8 MB',
      resolution: '0.05 m/px (UAV RGB)',
      crs: 'EPSG:4326 (WGS 84)',
      area: 'Ward 42, Bengaluru Urban',
      captureDate: '2026-03-02',
      sensor: 'DJI Matrice 300 RTK / Zenmuse P1',
      isDemo: true,
    };
    setSelectedFile(demoInfo);
    if (onDemoLoad) {
      onDemoLoad(demoInfo);
    }
  };

  return (
    <div className="space-y-4">
      {/* Drag & Drop Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
          dragActive
            ? 'border-blue-500 bg-blue-50/50 scale-[0.99]'
            : 'border-slate-300 hover:border-blue-400 bg-slate-50/50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".tif,.tiff,.png,.jpg,.jpeg,.geojson"
          onChange={handleChange}
          className="hidden"
        />

        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <UploadCloud size={32} />
        </div>

        <h3 className="text-base font-semibold text-slate-800 mb-1">
          Upload Drone or High-Resolution Satellite Imagery
        </h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
          Drag and drop GeoTIFF (.tif, .tiff), Orthomosaic raster, or high-res aerial imagery (JPG, PNG). Max file size 500MB.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-500 font-medium">
          <span className="bg-white border border-slate-200 px-2.5 py-1 rounded-md">GeoTIFF</span>
          <span className="bg-white border border-slate-200 px-2.5 py-1 rounded-md">Drone RGB Ortho</span>
          <span className="bg-white border border-slate-200 px-2.5 py-1 rounded-md">Multispectral</span>
          <span className="bg-white border border-slate-200 px-2.5 py-1 rounded-md">Satellite High-Res</span>
        </div>
      </div>

      {/* Demo Dataset Quick Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-500 text-white rounded-lg shadow-sm">
            <Sparkles size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide">
              Fast-Track Parcel Evaluation
            </h4>
            <p className="text-xs text-amber-800">
              Judges can test the entire pipeline with a pre-configured Drone Orthomosaic sample.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDemoClick}
          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-1.5 whitespace-nowrap"
        >
          <Sparkles size={14} />
          Load Demo Dataset
        </button>
      </div>
    </div>
  );
}
