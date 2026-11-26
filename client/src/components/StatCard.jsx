import React from 'react';

export default function StatCard({ title, value, icon: Icon, change, subtitle, color = 'blue' }) {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    purple: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    red: 'bg-rose-50 text-rose-600 border-rose-100',
  };

  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          {change && (
            <div className="flex items-center gap-1 mt-2">
              <span className="text-xs font-medium text-emerald-600">{change}</span>
              <span className="text-[11px] text-slate-400">vs last month</span>
            </div>
          )}
        </div>
        <div className={`p-3.5 rounded-xl border ${colorMap[color] || colorMap.blue}`}>
          {Icon && <Icon size={24} />}
        </div>
      </div>
    </div>
  );
}
