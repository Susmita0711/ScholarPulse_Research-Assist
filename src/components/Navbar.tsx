import React from 'react';
import { Sparkles, BookOpen, Upload, User, LogOut, CheckCircle2 } from 'lucide-react';
import { UserProfile, ResearchPaper } from '../types';

interface NavbarProps {
  currentView: 'landing' | 'dashboard' | 'workspace';
  setCurrentView: (view: 'landing' | 'dashboard' | 'workspace') => void;
  activePaper: ResearchPaper | null;
  userProfile: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  activePaper,
  userProfile,
  onOpenAuth,
  onLogout,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/70 border-b border-pink-100/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setCurrentView('landing')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-300 via-purple-200 to-amber-200 p-0.5 shadow-sm shadow-pink-300/40 group-hover:scale-105 transition-all">
            <div className="w-full h-full bg-white/90 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-pink-500 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg bg-gradient-to-r from-slate-900 via-purple-900 to-slate-800 bg-clip-text text-transparent">
                ScholarPulse
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase bg-pink-100/80 text-pink-700 rounded-full border border-pink-200/60">
                AI Assistant
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
              Intelligent Research Analysis
            </p>
          </div>
        </div>

        {/* Navigation Controls */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => setCurrentView('landing')}
            className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
              currentView === 'landing'
                ? 'bg-pink-100/70 text-pink-900 font-semibold shadow-2xs'
                : 'text-slate-600 hover:bg-slate-100/60 hover:text-slate-900'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => setCurrentView('dashboard')}
            className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
              currentView === 'dashboard'
                ? 'bg-pink-100/70 text-pink-900 font-semibold shadow-2xs'
                : 'text-slate-600 hover:bg-slate-100/60 hover:text-slate-900'
            }`}
          >
            Dashboard
          </button>

          {activePaper && (
            <button
              onClick={() => setCurrentView('workspace')}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                currentView === 'workspace'
                  ? 'bg-gradient-to-r from-pink-200/80 to-purple-200/80 text-slate-900 font-semibold shadow-2xs'
                  : 'text-pink-700 bg-pink-50/80 hover:bg-pink-100/60'
              }`}
            >
              <BookOpen className="w-4 h-4 text-pink-600" />
              <span className="max-w-[120px] sm:max-w-[180px] truncate">
                {activePaper.title}
              </span>
            </button>
          )}
        </nav>

        {/* User Profile / Auth Area */}
        <div className="flex items-center gap-2">
          {userProfile ? (
            <div className="flex items-center gap-2 bg-purple-50/80 border border-purple-100 rounded-2xl p-1 pr-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-200 to-pink-300 flex items-center justify-center font-bold text-slate-800 text-xs shadow-2xs">
                {userProfile.name.charAt(0)}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-slate-800 leading-none">
                  {userProfile.name}
                </p>
                <p className="text-[10px] text-slate-500">{userProfile.institution}</p>
              </div>
              <button
                onClick={onLogout}
                title="Log out"
                className="ml-1 text-slate-400 hover:text-rose-500 p-1 rounded-lg hover:bg-white/80 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-semibold bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 text-white shadow-sm shadow-pink-500/20 hover:opacity-95 hover:shadow-md transition-all active:scale-98"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
