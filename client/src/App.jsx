import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import NewProject from './pages/NewProject';
import ImageryUpload from './pages/ImageryUpload';
import AIAnalysis from './pages/AIAnalysis';
import ParcelMap from './pages/ParcelMap';
import Comparison from './pages/Comparison';
import ValidationCenter from './pages/ValidationCenter';
import DataExport from './pages/DataExport';
import ProjectHistory from './pages/ProjectHistory';
import About from './pages/About';
import Login from './pages/Login';
import { AnalysisProvider } from './context/AnalysisContext';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppRoutes() {
  const { user, status, authError, refreshUser } = useAuth();

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">Checking your session...</div>;
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-sm text-slate-600">{authError}</p>
        <button onClick={refreshUser} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-500">
          Retry
        </button>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" replace /> : <Login />}
      />
      <Route
        path="/"
        element={user ? <MainLayout /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="new-project" element={<NewProject />} />
        <Route path="upload" element={<ImageryUpload />} />
        <Route path="analysis" element={<AIAnalysis />} />
        <Route path="parcel-map" element={<ParcelMap />} />
        <Route path="comparison" element={<Comparison />} />
        <Route path="validation" element={<ValidationCenter />} />
        <Route path="export" element={<DataExport />} />
        <Route path="history" element={<ProjectHistory />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AnalysisProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AnalysisProvider>
    </AuthProvider>
  );
}
