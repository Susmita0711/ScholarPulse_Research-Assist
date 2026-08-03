import React, { useState, useEffect } from 'react';
import { Award, Loader2, Sparkles, Filter, CheckCircle2, TrendingUp } from 'lucide-react';
import { KeyFinding, ResearchPaper } from '../types';

interface FindingsTabProps {
  paper: ResearchPaper;
}

export const FindingsTab: React.FC<FindingsTabProps> = ({ paper }) => {
  const [findings, setFindings] = useState<KeyFinding[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState<string>('All');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFindings();
  }, [paper.id]);

  const fetchFindings = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/extract-findings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paperText: paper.text }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to extract key findings.');
      }

      setFindings(data.findings || []);
    } catch (err: any) {
      console.error('Findings error:', err);
      setError(err.message || 'Error extracting findings.');
    } finally {
      setIsLoading(false);
    }
  };

  const categories = ['All', 'Methodology', 'Result', 'Theoretical Insight', 'Dataset'];

  const filteredFindings = filter === 'All'
    ? findings
    : findings.filter((f) => f.category === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-800">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Key Scientific Findings & Contributions</h3>
            <p className="text-xs text-slate-500">
              Core empirical breakthroughs, theoretical novelties, and experimental performance highlights.
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                filter === cat
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isLoading && (
        <div className="py-12 flex flex-col items-center justify-center space-y-3 bg-white/60 rounded-3xl border border-pink-100">
          <Loader2 className="w-8 h-8 text-pink-500 animate-spin" />
          <p className="text-xs font-semibold text-slate-600">Extracting scientific breakthroughs...</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-2xl">
          {error}
        </div>
      )}

      {!isLoading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFindings.map((finding, idx) => (
            <div
              key={idx}
              className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs hover:border-pink-300 transition-all space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                    finding.category === 'Methodology'
                      ? 'bg-purple-100 text-purple-800'
                      : finding.category === 'Result'
                      ? 'bg-emerald-100 text-emerald-800'
                      : finding.category === 'Theoretical Insight'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-pink-100 text-pink-800'
                  }`}>
                    {finding.category}
                  </span>

                  {finding.impactScore && (
                    <div className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100 text-[11px] font-bold text-slate-700">
                      <TrendingUp className="w-3 h-3 text-pink-500" />
                      Impact {finding.impactScore}/10
                    </div>
                  )}
                </div>

                <h4 className="text-sm font-bold text-slate-900">
                  {finding.title}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {finding.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1 font-medium text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified from Paper
                </span>
                <span>Contribution #{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
