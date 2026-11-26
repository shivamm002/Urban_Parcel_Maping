import { Link, useLocation, NavLink } from 'react-router-dom';
import { Bell, User, MapPin, Menu, FileText, Split, Sparkles } from 'lucide-react';
import { useAnalysis } from '../context/AnalysisContext';

const topLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/parcel-map', label: 'Mapping' },
  { to: '/comparison', label: 'Before/After' },
  { to: '/validation', label: 'Validation' },
  { to: '/export', label: 'Data Export' },
  { to: '/about', label: 'About' },
];

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/': 'Dashboard',
  '/new-project': 'New Mapping Project',
  '/upload': 'Imagery Upload',
  '/analysis': 'AI Analysis',
  '/parcel-map': 'Parcel Map & GIS Workstation',
  '/comparison': 'Before vs After Comparison',
  '/validation': 'Cadastral Data Table & Validation',
  '/export': 'Data Export',
  '/history': 'Project History',
  '/about': 'About & Methodology',
};

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const { setIsReportOpen } = useAnalysis();
  const title = pageTitles[location.pathname] || 'Urban Planning';

  return (
    <header className="fixed top-0 right-0 left-0 h-14 bg-white border-b border-slate-200/80 shadow-2xs flex items-center px-4 z-20">
      {/* Left: menu + title */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <button onClick={onMenuClick} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
          <Menu size={18} className="text-slate-600" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
            <MapPin size={13} className="text-white" />
          </div>
          <span className="font-black text-slate-800 text-sm hidden sm:block">Urban Planning</span>
          <span className="text-slate-300 hidden sm:block">/</span>
          <span className="text-slate-500 text-xs font-semibold hidden sm:block">{title}</span>
        </div>
      </div>

      {/* Center nav links */}
      <nav className="hidden md:flex items-center gap-1 mx-auto">
        {topLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Right: actions & Generate Report trigger */}
      <div className="flex items-center gap-2 ml-auto">
        <button
          onClick={() => setIsReportOpen(true)}
          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors"
        >
          <FileText size={13} className="text-amber-400" />
          <span className="hidden sm:inline">Generate Report</span>
        </button>

        <button className="p-1.5 rounded-lg hover:bg-slate-100 relative">
          <Bell size={17} className="text-slate-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full" />
        </button>
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-black ml-1 shadow-2xs">
          AD
        </div>
      </div>
    </header>
  );
}
