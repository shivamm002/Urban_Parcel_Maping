import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderPlus, Globe, MapPin, Layers, FileUp, CheckCircle,
  AlertCircle, ArrowRight, Shield
} from 'lucide-react';
import { createProject } from '../services/api';

export default function NewProject() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    ward: '',
    imageryType: '',
    crs: '',
    resolution: '',
    existingCadastre: false,
    description: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitted(true);

    try {
      const { data } = await createProject({
        name: formData.name.trim(),
        location: formData.location.trim(),
        area: formData.ward.trim(),
        imageryType: formData.imageryType,
        crs: formData.crs,
        resolution: formData.resolution.trim(),
        existingCadastre: formData.existingCadastre,
        description: formData.description.trim(),
      });

      navigate('/upload', {
        state: {
          project: {
            ...formData,
            id: data.data.id,
            area: data.data.area,
          },
        },
      });
    } catch (error) {
      setSubmitError(error.response?.data?.message || 'Could not save the project. Check the server connection and try again.');
      setSubmitted(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
            <FolderPlus size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Create New Cadastral Mapping Project</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Initialize survey parameters, coordinate reference systems, and imagery constraints.
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        {submitError && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {submitError}
          </p>
        )}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              Project Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
              placeholder="e.g. Pune Ward 23 UAV Cadastre 2026"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                City / District / State <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                placeholder="e.g. Bengaluru, Karnataka"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Municipal Ward / Revenue Village <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.ward}
                onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                placeholder="e.g. Ward-42 / Sector-4"
              />
            </div>
          </div>

          {/* Imagery Type Radio */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
              Sensor / Imagery Platform <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  id: 'Drone',
                  title: 'Drone / UAV Orthomosaic',
                  desc: 'Ultra-high resolution (2cm - 5cm GSD), ideal for dense urban parcel boundaries',
                },
                {
                  id: 'Satellite',
                  title: 'Satellite High-Resolution',
                  desc: 'Regional coverage (30cm - 50cm GSD) from WorldView, Pleiades, or Cartosat',
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                    formData.imageryType === opt.id
                      ? 'border-blue-500 bg-blue-50/50 ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">{opt.title}</span>
                      <input
                        type="radio"
                        name="imageryType"
                        required
                        checked={formData.imageryType === opt.id}
                        onChange={() => setFormData({ ...formData, imageryType: opt.id })}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Coordinate Reference System (CRS) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Coordinate Reference System (CRS)
              </label>
              <select
                value={formData.crs}
                onChange={(e) => setFormData({ ...formData, crs: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
              >
                <option value="">Select a coordinate reference system (optional)</option>
                <option value="EPSG:4326 (WGS 84 - Lat/Long)">EPSG:4326 — WGS 84 (Global Lat/Long)</option>
                <option value="EPSG:32643 (WGS 84 / UTM Zone 43N)">EPSG:32643 — UTM Zone 43N (India West/South)</option>
                <option value="EPSG:32644 (WGS 84 / UTM Zone 44N)">EPSG:32644 — UTM Zone 44N (India Central/East)</option>
                <option value="EPSG:24378 (Kalianpur 1975 / India Zone IIa)">EPSG:24378 — Survey of India Kalianpur</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Target Ground Sampling Distance (GSD)
              </label>
              <input
                type="text"
                value={formData.resolution}
                onChange={(e) => setFormData({ ...formData, resolution: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                placeholder="e.g. 0.05m"
              />
            </div>
          </div>

          {/* Existing Cadastral Data Upload option */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-800">Existing Legacy Cadastral Map (Optional)</h4>
                <p className="text-[11px] text-slate-500">
                  Upload legacy revenue records (.geojson / .shp / scanned khasra map) for automated AI boundary alignment.
                </p>
              </div>
              <input
                type="file"
                className="text-xs file:mr-2 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              Project Description / Municipal Notes
            </label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
              placeholder="Add project notes (optional)"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 flex items-center gap-1">
            <Shield size={12} className="text-blue-600" />
            Configures workspace according to National Urban Geospatial Guidelines (NUGP)
          </span>

          <button
            type="submit"
            disabled={submitted}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
          >
            {submitted ? 'Saving Project...' : 'Create Project & Proceed to Upload'}
            <ArrowRight size={14} />
          </button>
        </div>
      </form>
    </div>
  );
}
