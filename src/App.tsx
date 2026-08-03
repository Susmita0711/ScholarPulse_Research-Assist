import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { PaperWorkspace } from './components/PaperWorkspace';
import { AuthModal } from './components/AuthModal';
import { ResearchPaper, UserProfile } from './types';
import { Sparkles, Heart } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'workspace'>('landing');
  const [activePaper, setActivePaper] = useState<ResearchPaper | null>(null);
  const [savedPapers, setSavedPapers] = useState<ResearchPaper[]>([]);
  const [samplePapers, setSamplePapers] = useState<ResearchPaper[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>({
    name: 'Dr. Elena Rostova',
    email: 'scholar@researcher.ai',
    role: 'Senior Research Scholar',
    institution: 'Stanford AI Lab',
    savedPapersCount: 2,
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    fetchSamplePapers();
  }, []);

  const fetchSamplePapers = async () => {
    try {
      const response = await fetch('/api/sample-papers');
      const data = await response.json();
      if (response.ok && data.success) {
        setSamplePapers(data.papers || []);
      }
    } catch (err) {
      console.error('Failed to fetch sample papers:', err);
    }
  };

  const handleSelectPaper = (paper: ResearchPaper) => {
    setActivePaper(paper);

    // Save to library if it's new and non-sample
    if (!paper.isSample && !savedPapers.some((p) => p.id === paper.id)) {
      setSavedPapers((prev) => [paper, ...prev]);
    }

    setCurrentView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemovePaper = (paperId: string) => {
    setSavedPapers((prev) => prev.filter((p) => p.id !== paperId));
    if (activePaper?.id === paperId) {
      setActivePaper(null);
      setCurrentView('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-800 font-sans flex flex-col selection:bg-pink-200 selection:text-pink-900">
      {/* Top Glass Navigation Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        activePaper={activePaper}
        userProfile={userProfile}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={() => setUserProfile(null)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {currentView === 'landing' && (
          <LandingPage
            onGetStarted={() => setCurrentView('dashboard')}
            onSelectSample={handleSelectPaper}
            samplePapers={samplePapers}
          />
        )}

        {currentView === 'dashboard' && (
          <Dashboard
            onPaperSelected={handleSelectPaper}
            savedPapers={savedPapers}
            samplePapers={samplePapers}
            userProfile={userProfile}
            onRemovePaper={handleRemovePaper}
          />
        )}

        {currentView === 'workspace' && activePaper && (
          <PaperWorkspace
            paper={activePaper}
            onBackToDashboard={() => setCurrentView('dashboard')}
          />
        )}
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(profile) => setUserProfile(profile)}
      />

      {/* Footer */}
      <footer className="w-full border-t border-pink-100/80 bg-white/60 backdrop-blur-md py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>ScholarPulse AI Assistant • Production Ready</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Powered by</span>
            <span className="font-bold text-slate-800">Google Gemini 3.6 Flash</span>
            <span>& Express</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
