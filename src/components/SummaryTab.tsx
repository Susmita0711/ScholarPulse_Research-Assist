import React from 'react';
import { Sparkles, CheckCircle2, BookOpen, Download, Cpu, BarChart3, ShieldAlert, Award } from 'lucide-react';
import { PaperSummary, ResearchPaper } from '../types';
import { exportSummaryToPdf } from '../utils/pdfExport';

interface SummaryTabProps {
  summary: PaperSummary;
  paper: ResearchPaper;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({ summary, paper }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Short Summary Executive Banner */}
      <div className="bg-gradient-to-r from-pink-100/90 via-purple-100/70 to-amber-100/80 rounded-3xl p-6 border border-pink-200/60 shadow-sm relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-white/80 rounded-xl text-pink-600 shadow-2xs">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-pink-800">
              Executive AI Summary
            </span>
          </div>

          <button
            onClick={() => exportSummaryToPdf(paper, summary)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white/90 hover:bg-white text-slate-800 text-xs font-bold rounded-xl border border-pink-200 shadow-2xs transition-all hover:scale-102 active:scale-98"
          >
            <Download className="w-3.5 h-3.5 text-pink-600" />
            Export Summary PDF
          </button>
        </div>

        <p className="text-sm font-medium text-slate-800 leading-relaxed">
          {summary.shortSummary}
        </p>

        {/* Key Takeaways Badges Grid */}
        <div className="mt-5 pt-4 border-t border-pink-200/50">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
            Core Breakthrough Takeaways
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {summary.keyTakeaways.map((takeaway, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 bg-white/80 rounded-2xl border border-pink-100/80 shadow-2xs"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 font-medium leading-snug">
                  {takeaway}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Section Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Background & Motivation */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-3 hover:border-pink-200 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-100 text-purple-700">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Background & Problem Context</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {summary.detailedSummary.backgroundAndMotivation}
          </p>
        </div>

        {/* Core Methodology */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-3 hover:border-pink-200 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Novel Architecture & Methodology</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {summary.detailedSummary.coreMethodology}
          </p>
        </div>

        {/* Experimental Results */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-3 hover:border-pink-200 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-pink-100 text-pink-700">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Experimental Results & Benchmarks</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {summary.detailedSummary.experimentalResults}
          </p>
        </div>

        {/* Conclusion & Broader Impact */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-3 hover:border-pink-200 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Conclusion & Broader Impact</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {summary.detailedSummary.conclusionAndImpact}
          </p>
        </div>
      </div>
    </div>
  );
};
