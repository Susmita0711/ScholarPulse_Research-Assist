import React, { useState, useEffect } from 'react';
import { AlertTriangle, Compass, Loader2, Sparkles, CheckCircle, ArrowUpRight } from 'lucide-react';
import { ResearchGap, FutureWorkSuggestion, ResearchPaper } from '../types';

interface GapsTabProps {
  paper: ResearchPaper;
}

export const GapsTab: React.FC<GapsTabProps> = ({ paper }) => {
  const [gaps, setGaps] = useState<ResearchGap[]>([]);
  const [suggestions, setSuggestions] = useState<FutureWorkSuggestion[]>([]);
  const [isLoadingGaps, setIsLoadingGaps] = useState(false);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchGapsAndFutureWork();
  }, [paper.id]);

  const fetchGapsAndFutureWork = async () => {
    setIsLoadingGaps(true);
    setIsLoadingSuggestions(true);
    setError(null);

    try {
      const [gapsRes, futureRes] = await Promise.all([
        fetch('/api/find-gaps', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ paperText: paper.text }),
        }),
        fetch('/api/future-work', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ paperText: paper.text }),
        }),
      ]);

      const gapsData = await gapsRes.json();
      const futureData = await futureRes.json();

      if (gapsRes.ok && gapsData.success) {
        setGaps(gapsData.gaps || []);
      }
      if (futureRes.ok && futureData.success) {
        setSuggestions(futureData.suggestions || []);
      }
    } catch (err: any) {
      console.error('Gaps/Future work error:', err);
      setError('Error generating research gaps and future directions.');
    } finally {
      setIsLoadingGaps(false);
      setIsLoadingSuggestions(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Research Gaps Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md rounded-3xl p-5 border border-pink-100/70 shadow-2xs">
          <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-900">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Identified Research Gaps & Limitations</h3>
            <p className="text-xs text-slate-500">
              Critical evaluation of dataset biases, computational bottlenecks, and boundary conditions.
            </p>
          </div>
        </div>

        {isLoadingGaps ? (
          <div className="py-8 flex items-center justify-center space-y-2 bg-white/60 rounded-3xl border border-pink-100">
            <Loader2 className="w-6 h-6 text-pink-500 animate-spin" />
            <span className="text-xs font-semibold text-slate-600 ml-2">Critiquing methodology...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {gaps.map((gap, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-3 hover:border-amber-300 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                    {gap.area}
                  </span>

                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    gap.severity === 'High'
                      ? 'bg-rose-100 text-rose-800'
                      : gap.severity === 'Medium'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {gap.severity} Impact Gap
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900">
                  {gap.limitation}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {gap.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Suggested Future Work Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3 bg-gradient-to-r from-purple-100/80 via-pink-100/60 to-amber-100/80 rounded-3xl p-5 border border-purple-200/60 shadow-2xs">
          <div className="p-2.5 rounded-2xl bg-white text-purple-700 shadow-2xs">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Actionable Future Work & Research Directions</h3>
            <p className="text-xs text-slate-600">
              Innovative project proposals and extensions for graduate thesis work or follow-up publications.
            </p>
          </div>
        </div>

        {isLoadingSuggestions ? (
          <div className="py-8 flex items-center justify-center bg-white/60 rounded-3xl border border-pink-100">
            <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />
            <span className="text-xs font-semibold text-slate-600 ml-2">Formulating thesis extensions...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestions.map((sug, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-3 hover:border-purple-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
                      Proposal #{idx + 1}
                    </span>

                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      sug.feasibility === 'High'
                        ? 'bg-emerald-100 text-emerald-800'
                        : sug.feasibility === 'Medium'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-purple-100 text-purple-900'
                    }`}>
                      Feasibility: {sug.feasibility}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    {sug.title}
                  </h4>

                  <div className="space-y-1.5 pt-1">
                    <p className="text-xs text-slate-700 font-medium">
                      <span className="font-bold text-purple-900">Proposed Approach:</span> {sug.potentialApproach}
                    </p>
                    <p className="text-xs text-slate-500">
                      <span className="font-bold text-slate-700">Expected Impact:</span> {sug.expectedImpact}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end text-[11px] text-pink-600 font-bold gap-1 cursor-pointer hover:underline">
                  <span>Explore Project Blueprint</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
