import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Lightbulb, Award, Compass, MessageSquare, Brain, Download, Loader2, ArrowLeft } from 'lucide-react';
import { ResearchPaper, PaperSummary } from '../types';
import { SummaryTab } from './SummaryTab';
import { ExplainTab } from './ExplainTab';
import { FindingsTab } from './FindingsTab';
import { GapsTab } from './GapsTab';
import { ChatTab } from './ChatTab';
import { StudyTab } from './StudyTab';
import { exportSummaryToPdf } from '../utils/pdfExport';

interface PaperWorkspaceProps {
  paper: ResearchPaper;
  onBackToDashboard: () => void;
}

export const PaperWorkspace: React.FC<PaperWorkspaceProps> = ({ paper, onBackToDashboard }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'explain' | 'findings' | 'gaps' | 'chat' | 'study'>('summary');
  const [summary, setSummary] = useState<PaperSummary | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  useEffect(() => {
    fetchSummary();
  }, [paper.id]);

  const fetchSummary = async () => {
    setIsLoadingSummary(true);
    setSummaryError(null);

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paperText: paper.text,
          title: paper.title,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate paper summary.');
      }

      setSummary(data.summary);
    } catch (err: any) {
      console.error('Summary error:', err);
      setSummaryError(err.message || 'Error generating summary.');
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const tabs = [
    { id: 'summary', label: 'AI Summary', icon: Sparkles },
    { id: 'explain', label: 'Explain Concepts', icon: Lightbulb },
    { id: 'findings', label: 'Key Findings', icon: Award },
    { id: 'gaps', label: 'Gaps & Future Work', icon: Compass },
    { id: 'chat', label: 'Ask Paper (Chat)', icon: MessageSquare },
    { id: 'study', label: 'Quizzes & Flashcards', icon: Brain },
  ] as const;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Workspace Header */}
      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToDashboard}
              className="p-2 bg-slate-100 hover:bg-pink-100 text-slate-600 hover:text-pink-700 rounded-2xl transition-colors"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold bg-pink-100 text-pink-800 rounded-full uppercase tracking-wider">
                  Active Analysis
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  Uploaded: {paper.uploadedAt}
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 mt-1 line-clamp-1">
                {paper.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {summary && (
              <button
                onClick={() => exportSummaryToPdf(paper, summary)}
                className="px-4 py-2 bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 text-white font-semibold text-xs rounded-2xl shadow-sm shadow-pink-500/20 hover:opacity-95 transition-all flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Export PDF</span>
              </button>
            )}
          </div>
        </div>

        {/* Paper Details Pills */}
        <div className="flex items-center gap-3 text-xs text-slate-500 font-medium flex-wrap pt-2 border-t border-slate-100">
          <span className="bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-100">
            📄 Pages: <strong className="text-slate-800">{paper.pageCount || 'N/A'}</strong>
          </span>
          <span className="bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-100">
            📝 Word Count: <strong className="text-slate-800">{paper.wordCount || 'N/A'}</strong>
          </span>
          <span className="bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-100">
            💾 Size: <strong className="text-slate-800">{paper.fileSize || 'Sample'}</strong>
          </span>
        </div>
      </div>

      {/* Main Tab Bar */}
      <div className="flex items-center gap-2 overflow-x-auto bg-white/70 backdrop-blur-md p-1.5 rounded-3xl border border-pink-100/70 shadow-2xs">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 text-white shadow-sm shadow-pink-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      {activeTab === 'summary' && (
        isLoadingSummary ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3 bg-white/60 rounded-3xl border border-pink-100">
            <Loader2 className="w-8 h-8 text-pink-500 animate-spin" />
            <p className="text-xs font-semibold text-slate-600">Generating structured paper summary...</p>
          </div>
        ) : summaryError ? (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-2xl">
            {summaryError}
          </div>
        ) : summary ? (
          <SummaryTab summary={summary} paper={paper} />
        ) : null
      )}

      {activeTab === 'explain' && <ExplainTab paper={paper} />}
      {activeTab === 'findings' && <FindingsTab paper={paper} />}
      {activeTab === 'gaps' && <GapsTab paper={paper} />}
      {activeTab === 'chat' && <ChatTab paper={paper} />}
      {activeTab === 'study' && <StudyTab paper={paper} />}
    </div>
  );
};
