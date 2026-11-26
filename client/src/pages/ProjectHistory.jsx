import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock, Map, Download, Search, Filter, ExternalLink,
  FolderArchive, CheckCircle2, AlertCircle, Plus
} from 'lucide-react';
import { getStatusBadgeClass, getStatusLabel } from '../utils/exportUtils';
import { downloadGeoJSON } from '../utils/exportUtils';
import { DEMO_PARCELS } from '../data/demoGeoJSON';
import { getProjects } from '../services/api';

export default function ProjectHistory() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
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

  const filtered = projects.filter((p) => {
    const matchText =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.area.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchText) return false;
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    return true;
  });

  const handleQuickExport = (proj) => {
    downloadGeoJSON(DEMO_PARCELS, `${proj.name.toLowerCase().replace(/\s+/g, '_')}_cadastre.geojson`);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            <Clock size={14} />
            <span>Cadastral Records Archive</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Cadastral Mapping Project History
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit trail of completed UAV drone runs, satellite imagery segmentations, and published municipal cadastres.
          </p>
        </div>

        <button
          onClick={() => navigate('/new-project')}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus size={16} /> New Mapping Project
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by project name or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          {['all', 'completed', 'validation_required', 'processing'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 text-xs rounded-lg font-medium transition-all ${
                statusFilter === st
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {st === 'all' ? 'All Records' : getStatusLabel(st)}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">#</th>
                <th className="py-3.5 px-4">Project Name & Description</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Imagery Mode</th>
                <th className="py-3.5 px-4">Parcels</th>
                <th className="py-3.5 px-4">Confidence</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Survey Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projectsLoading && (
                <tr><td colSpan={9} className="px-4 py-6 text-center text-slate-500">Loading saved projects...</td></tr>
              )}
              {!projectsLoading && projectsError && (
                <tr><td colSpan={9} role="alert" className="px-4 py-6 text-center text-rose-600">{projectsError}</td></tr>
              )}
              {!projectsLoading && !projectsError && filtered.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-6 text-center text-slate-500">No matching projects found.</td></tr>
              )}
              {!projectsLoading && !projectsError && filtered.map((proj, idx) => (
                <tr key={proj.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-400 text-[11px]">
                    0{idx + 1}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-900">{proj.name}</div>
                    <div className="text-[11px] text-slate-400 line-clamp-1 max-w-xs mt-0.5">
                      {proj.description}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    <div>{proj.location}</div>
                    <div className="text-[10px] text-slate-400">{proj.area}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-medium text-slate-700 text-[11px]">
                      {proj.imageryType}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    {proj.parcels}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-700">
                    {proj.avgConfidence ? `${proj.avgConfidence}%` : 'Calculating...'}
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
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => navigate('/parcel-map')}
                        className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold text-[11px] flex items-center gap-1 transition-colors"
                        title="View Interactive GIS Map"
                      >
                        <Map size={12} /> Map
                      </button>
                      <button
                        onClick={() => handleQuickExport(proj)}
                        className="p-1 rounded text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                        title="Quick Export GeoJSON"
                      >
                        <Download size={14} />
                      </button>
                    </div>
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
