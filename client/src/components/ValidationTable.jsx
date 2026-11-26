import React, { useState, useMemo } from 'react';
import {
  CheckCircle2, XCircle, AlertCircle, Edit3, Eye,
  Filter, Search, ArrowUpDown, ShieldCheck, CheckCheck, ChevronLeft, ChevronRight
} from 'lucide-react';
import {
  getConfidenceBadgeClass,
  getStatusBadgeClass,
  getStatusLabel,
  formatArea,
} from '../utils/exportUtils';

export default function ValidationTable({
  parcels = [],
  selectedParcelId,
  onSelectParcel,
  onApprove,
  onReject,
  onReview,
  onBatchApproveHighConfidence,
}) {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('confidence');
  const [sortOrder, setSortOrder] = useState('asc'); // lowest confidence first for review

  // Pagination state (Requirement 8)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Filter & sort
  const filteredParcels = useMemo(() => {
    return parcels.filter((p) => {
      const matchesSearch =
        p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.owner && p.owner.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.landUse && p.landUse.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.surveyNo && p.surveyNo.toLowerCase().includes(searchTerm.toLowerCase()));

      if (!matchesSearch) return false;

      if (filter === 'high') return p.confidence > 90;
      if (filter === 'medium') return p.confidence >= 70 && p.confidence <= 90;
      if (filter === 'low') return p.confidence < 70;
      if (filter === 'review') return p.status === 'review';
      if (filter === 'approved') return p.status === 'approved';
      if (filter === 'rejected') return p.status === 'rejected';

      return true;
    }).sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [parcels, filter, searchTerm, sortField, sortOrder]);

  // Paginated items
  const totalPages = Math.max(1, Math.ceil(filteredParcels.length / pageSize));
  const paginatedParcels = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredParcels.slice(start, start + pageSize);
  }, [filteredParcels, currentPage, pageSize]);

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const highCount = parcels.filter(p => p.confidence > 90).length;
  const mediumCount = parcels.filter(p => p.confidence >= 70 && p.confidence <= 90).length;
  const lowCount = parcels.filter(p => p.confidence < 70).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
      {/* Confidence Breakdown Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x border-b border-slate-200 bg-slate-50/60 text-xs">
        <button
          onClick={() => { setFilter('high'); setCurrentPage(1); }}
          className={`p-3.5 text-left transition-colors flex items-center justify-between ${
            filter === 'high' ? 'bg-emerald-50/80 border-b-2 border-b-emerald-600' : 'hover:bg-slate-100/50'
          }`}
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
              High Confidence (&gt;90%)
            </span>
            <p className="font-bold text-slate-800 text-sm mt-0.5">{highCount} Parcels</p>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
            Auto-Approved
          </span>
        </button>

        <button
          onClick={() => { setFilter('medium'); setCurrentPage(1); }}
          className={`p-3.5 text-left transition-colors flex items-center justify-between ${
            filter === 'medium' ? 'bg-amber-50/80 border-b-2 border-b-amber-600' : 'hover:bg-slate-100/50'
          }`}
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
              Medium Confidence (70–90%)
            </span>
            <p className="font-bold text-slate-800 text-sm mt-0.5">{mediumCount} Parcels</p>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
            Standard Audit
          </span>
        </button>

        <button
          onClick={() => { setFilter('low'); setCurrentPage(1); }}
          className={`p-3.5 text-left transition-colors flex items-center justify-between ${
            filter === 'low' ? 'bg-rose-50/80 border-b-2 border-b-rose-600' : 'hover:bg-slate-100/50'
          }`}
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800">
              Low Confidence (&lt;70%)
            </span>
            <p className="font-bold text-slate-800 text-sm mt-0.5">{lowCount} Parcels</p>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800">
            Manual Verification
          </span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
            <Filter size={13} /> Filter:
          </span>
          {[
            { key: 'all', label: 'All Parcels' },
            { key: 'high', label: 'High (>90%)' },
            { key: 'medium', label: 'Medium (70-90%)' },
            { key: 'low', label: 'Low (<70%)' },
            { key: 'review', label: 'Needs Review' },
            { key: 'approved', label: 'Approved' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => { setFilter(key); setCurrentPage(1); }}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                filter === key
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-56">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search Parcel ID, land use..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          {onBatchApproveHighConfidence && (
            <button
              onClick={onBatchApproveHighConfidence}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm whitespace-nowrap transition-colors"
            >
              <CheckCheck size={14} />
              Approve All High
            </button>
          )}
        </div>
      </div>

      {/* Cadastral Data Table matching Requirement 8 */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-100 text-slate-600 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
            <tr>
              <th className="py-3 px-4 cursor-pointer hover:bg-slate-200/60" onClick={() => toggleSort('id')}>
                <div className="flex items-center gap-1">Parcel ID <ArrowUpDown size={11} /></div>
              </th>
              <th className="py-3 px-4 cursor-pointer hover:bg-slate-200/60" onClick={() => toggleSort('area')}>
                <div className="flex items-center gap-1">Area <ArrowUpDown size={11} /></div>
              </th>
              <th className="py-3 px-4">Land Use</th>
              <th className="py-3 px-4">Building</th>
              <th className="py-3 px-4 cursor-pointer hover:bg-slate-200/60" onClick={() => toggleSort('confidence')}>
                <div className="flex items-center gap-1">Confidence <ArrowUpDown size={11} /></div>
              </th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Verification Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedParcels.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-slate-400">
                  No cadastral parcels matched the current filter.
                </td>
              </tr>
            ) : (
              paginatedParcels.map((parcel) => {
                const isSelected = parcel.id === selectedParcelId;
                const isLow = parcel.confidence < 70;

                return (
                  <tr
                    key={parcel.id}
                    onClick={() => onSelectParcel && onSelectParcel(parcel)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-blue-50/80 border-l-4 border-l-blue-600 font-medium'
                        : isLow
                        ? 'bg-rose-50/30 hover:bg-rose-50/60'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          parcel.confidence > 90 ? 'bg-emerald-500' : parcel.confidence >= 70 ? 'bg-amber-500' : 'bg-rose-500'
                        }`}></span>
                        <span>{parcel.id}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-700">
                      {formatArea(parcel.area)}
                    </td>

                    <td className="py-3.5 px-4 text-slate-700">
                      {parcel.landUse || 'Residential'}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium ${
                        parcel.building === 'Detected'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : 'bg-slate-100 text-slate-500'
                      }`}>
                        {parcel.building || 'None'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-col items-start gap-0.5">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold text-[11px] ${getConfidenceBadgeClass(parcel.confidence)}`}>
                          {parcel.confidence}%
                        </span>
                        {isLow && (
                          <span className="text-[10px] font-semibold text-rose-600 flex items-center gap-0.5">
                            <AlertCircle size={10} /> Requires Manual Verification
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadgeClass(parcel.status)}`}>
                        {getStatusLabel(parcel.status)}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onSelectParcel && onSelectParcel(parcel)}
                          className="px-2.5 py-1 bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors shadow-2xs"
                        >
                          <Eye size={12} />
                          Review
                        </button>
                        <button
                          onClick={() => onApprove && onApprove(parcel.id)}
                          className="p-1 hover:bg-emerald-100 text-emerald-600 rounded-md transition-colors"
                          title="Approve"
                        >
                          <CheckCircle2 size={16} />
                        </button>
                        <button
                          onClick={() => onReject && onReject(parcel.id)}
                          className="p-1 hover:bg-rose-100 text-rose-600 rounded-md transition-colors"
                          title="Reject"
                        >
                          <XCircle size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer matching Requirement 8 */}
      <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <div>
          Showing <span className="font-semibold text-slate-800">{Math.min(filteredParcels.length, (currentPage - 1) * pageSize + 1)}</span> to{' '}
          <span className="font-semibold text-slate-800">{Math.min(filteredParcels.length, currentPage * pageSize)}</span> of{' '}
          <span className="font-semibold text-slate-800">{filteredParcels.length}</span> parcels
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={14} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              className={`w-7 h-7 rounded-lg text-xs font-semibold transition-all ${
                currentPage === pageNum
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
