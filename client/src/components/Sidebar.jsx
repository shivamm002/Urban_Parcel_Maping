import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Plus, Upload, Cpu, Map, CheckSquare,
  Download, Clock, Settings, MapPin, ChevronLeft, ChevronRight, Split, FileText
} from 'lucide-react';
import { useAnalysis } from '../context/AnalysisContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/new-project', label: 'New Mapping Project', icon: Plus },
  { to: '/upload', label: 'Imagery Upload', icon: Upload },
  { to: '/analysis', label: 'AI Analysis', icon: Cpu },
  { to: '/parcel-map', label: 'Parcel Map', icon: Map },
  { to: '/comparison', label: 'Before vs. After', icon: Split },
  { to: '/validation', label: 'Cadastral Data & Audit', icon: CheckSquare },
  { to: '/export', label: 'Export Data', icon: Download },
  { to: '/history', label: 'Project History', icon: Clock },
  { to: '/about', label: 'About & Methodology', icon: Settings },
];

export default function Sidebar({ collapsed, onToggle, onProfileClick, user }) {
  const { setIsReportOpen } = useAnalysis();

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-slate-900 text-white flex flex-col transition-all duration-200 z-30 ${collapsed ? 'w-16' : 'w-64'}`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-800">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <MapPin size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm leading-tight">Urban GIS</p>
            <p className="text-blue-400 text-xs font-medium">Parcel Mapping</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto space-y-0.5">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-xl transition-colors text-xs font-semibold ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
            title={collapsed ? label : undefined}
          >
            <Icon size={16} className="flex-shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Quick Report Trigger in Sidebar */}
      {!collapsed && (
        <div className="px-3 mb-2">
          <button
            onClick={() => setIsReportOpen(true)}
            className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-slate-700"
          >
            <FileText size={14} className="text-amber-400" />
            Generate Report
          </button>
        </div>
      )}

      {/* Toggle + User */}
      <div className="border-t border-slate-800 p-3">
        <button
          type="button"
          onClick={onProfileClick}
          title={collapsed ? 'Open user profile' : undefined}
          className={`flex w-full items-center gap-3 rounded-lg py-1.5 text-left hover:bg-slate-800 transition-colors ${collapsed ? 'justify-center px-1 mb-2.5' : 'px-2 mb-2.5'}`}
        >
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
            {(user?.name || 'U').split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-xs text-white font-bold truncate">{user?.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{user?.email || user?.userId}</p>
            </div>
          )}
        </button>
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 py-1 px-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!collapsed && <span className="text-[11px]">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
