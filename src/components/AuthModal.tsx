import React, { useState } from 'react';
import { X, Mail, Lock, User, GraduationCap, Sparkles, CheckCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (profile: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('scholar@researcher.ai');
  const [password, setPassword] = useState('••••••••');
  const [name, setName] = useState('Dr. Elena Rostova');
  const [institution, setInstitution] = useState('Stanford AI Lab');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess({
      name: tab === 'login' ? 'Dr. Elena Rostova' : name,
      email,
      role: 'Senior Research Scholar',
      institution: tab === 'login' ? 'Stanford AI Lab' : institution,
      savedPapersCount: 3,
    });
    onClose();
  };

  const handleGuestLogin = () => {
    onLoginSuccess({
      name: 'Guest Researcher',
      email: 'guest@scholar.ai',
      role: 'Visiting Fellow',
      institution: 'Academic Open Access',
      savedPapersCount: 1,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white/95 rounded-3xl shadow-2xl border border-pink-100 overflow-hidden">
        {/* Modal Top Header Banner */}
        <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-amber-100 p-6 pb-5 border-b border-pink-100/60 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 bg-white/80 hover:bg-white rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 rounded-xl bg-white/80 text-pink-600 shadow-2xs">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-pink-700">
              Scholar Access
            </span>
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            {tab === 'login' ? 'Welcome Back, Researcher' : 'Create Scholar Account'}
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Access your saved paper analysis, custom chat histories, and study sets.
          </p>

          {/* Tab buttons */}
          <div className="flex bg-white/60 p-1 rounded-2xl mt-4 border border-pink-100">
            <button
              onClick={() => setTab('login')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                tab === 'login'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setTab('register')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                tab === 'register'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Register
            </button>
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {tab === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300"
                    placeholder="Dr. Jane Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Institution / Org</label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300"
                    placeholder="MIT AI Laboratory"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Academic Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300"
                placeholder="scholar@university.edu"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 text-white font-semibold text-sm rounded-xl shadow-sm shadow-pink-500/20 hover:opacity-95 transition-all"
          >
            {tab === 'login' ? 'Sign In' : 'Create Account'}
          </button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-[11px] uppercase">
              <span className="bg-white px-2 text-slate-400 font-medium">Or continue as</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGuestLogin}
            className="w-full py-2 border border-purple-200 bg-purple-50/50 hover:bg-purple-100/60 text-purple-900 font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
          >
            <CheckCircle className="w-3.5 h-3.5 text-purple-600" />
            Instant Guest Access (No password required)
          </button>
        </form>
      </div>
    </div>
  );
};
