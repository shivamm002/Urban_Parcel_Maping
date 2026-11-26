import React from 'react';
import { LogOut, Mail, Shield, UserRound, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProfileModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const initials = (user?.name || 'U').split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const [error, setError] = React.useState('');

  if (!isOpen) return null;

  const handleLogout = async () => {
    setError('');
    try {
      await logout();
    } catch (logoutError) {
      setError(logoutError.response?.data?.message || 'Could not log out. Please try again.');
      return;
    }
    navigate('/login', { replace: true });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-bold text-slate-900">User Profile</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close profile"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
              {initials}
            </div>
            <div>
              <p className="font-bold text-slate-900">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.role}</p>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
            <div className="flex items-center gap-3 text-slate-600">
              <UserRound size={16} />
              <span>User ID: <strong className="text-slate-800">{user?.userId}</strong></span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Mail size={16} />
              <span>{user?.email || 'No email configured'}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Shield size={16} />
              <span>{user.role}</span>
            </div>
          </div>

          {error && <p role="alert" className="mt-3 text-xs text-red-600">{error}</p>}

          <button
            type="button"
            onClick={handleLogout}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-bold text-red-600 hover:bg-red-100"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
