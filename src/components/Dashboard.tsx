import React from 'react';
import { UploadZone } from './UploadZone';
import { ResearchPaper, UserProfile } from '../types';
import { BookOpen, Sparkles, Clock, Trash2, ArrowRight, FileText, User } from 'lucide-react';

interface DashboardProps {
  onPaperSelected: (paper: ResearchPaper) => void;
  savedPapers: ResearchPaper[];
  samplePapers: ResearchPaper[];
  userProfile: UserProfile | null;
  onRemovePaper: (paperId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onPaperSelected,
  savedPapers,
  samplePapers,
  userProfile,
  onRemovePaper,
}) => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-pink-100/90 via-purple-100/70 to-amber-100/80 rounded-3xl p-6 border border-pink-200/60 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-bold bg-white text-pink-700 rounded-full uppercase tracking-wider shadow-2xs">
              Scholar Workspace
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Welcome, {userProfile?.name || 'Research Scholar'}!
          </h1>
          <p className="text-xs text-slate-600">
            Upload new papers or jump back into your recent literature reviews.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/80 p-3 rounded-2xl border border-pink-100 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-amber-300 text-white flex items-center justify-center font-bold text-sm shadow-2xs">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-base font-bold text-slate-900 leading-none">
              {savedPapers.length + samplePapers.length}
            </span>
            <span className="text-[11px] text-slate-500 font-medium">Indexed Papers</span>
          </div>
        </div>
      </div>

      {/* Upload Zone */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-pink-500" />
          Analyze New Paper
        </h2>
        <UploadZone onPaperLoaded={onPaperSelected} samplePapers={samplePapers} />
      </section>

      {/* Recent Research Library */}
      {savedPapers.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-purple-600" />
            Your Uploaded Library ({savedPapers.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedPapers.map((paper) => (
              <div
                key={paper.id}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-5 border border-pink-100/70 shadow-2xs hover:border-pink-300 transition-all space-y-3 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-purple-100 text-purple-800 rounded-md">
                      Uploaded PDF
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemovePaper(paper.id);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                      title="Remove paper"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 className="text-xs font-bold text-slate-900 line-clamp-2 group-hover:text-pink-600 transition-colors">
                    {paper.title}
                  </h3>

                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    {paper.text.substring(0, 150)}...
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {paper.uploadedAt}
                  </span>

                  <button
                    onClick={() => onPaperSelected(paper)}
                    className="flex items-center gap-1 font-bold text-pink-600 hover:underline"
                  >
                    <span>Open Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
