import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import ReportModal from '../components/ReportModal';
import { useAnalysis } from '../context/AnalysisContext';
import ProfileModal from '../components/ProfileModal';
import { useAuth } from '../context/AuthContext';

export default function MainLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { isReportOpen, setIsReportOpen } = useAnalysis();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Fixed Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        onProfileClick={() => setIsProfileOpen(true)}
        user={user}
      />

      {/* Main Container */}
      <div
        className={`flex-1 flex flex-col transition-all duration-200 min-h-screen ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        }`}
      >
        {/* Top Navbar */}
        <Navbar onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />

        {/* Content Outlet */}
        <main className="flex-1 mt-14 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Global Report Modal */}
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
      />
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </div>
  );
}
