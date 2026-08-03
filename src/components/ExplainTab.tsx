import React, { useState } from 'react';
import { Lightbulb, Search, Loader2, Sparkles, BookOpen, Layers, CheckCircle } from 'lucide-react';
import { ConceptExplanation, ResearchPaper } from '../types';

interface ExplainTabProps {
  paper: ResearchPaper;
}

export const ExplainTab: React.FC<ExplainTabProps> = ({ paper }) => {
  const [concept, setConcept] = useState('');
  const [audience, setAudience] = useState<'Beginner' | 'Undergraduate' | 'PhD Specialist'>('Undergraduate');
  const [isLoading, setIsLoading] = useState(false);
  const [explanation, setExplanation] = useState<ConceptExplanation | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Suggested terms from common research topics
  const sampleSuggestions = paper.isSample
    ? paper.id.includes('climate')
      ? ['Graph Neural Network (GNN)', 'ERA5 Reanalysis Dataset', 'Autoregressive Weather Forecast', 'Geodesic Multi-Mesh']
      : ['Scaled Dot-Product Attention', 'Multi-Head Attention', 'Positional Encoding', 'Encoder-Decoder Architecture']
    : ['Methodology Framework', 'Benchmark Evaluation', 'Ablation Study', 'Loss Function Optimization'];

  const handleExplain = async (targetConcept?: string) => {
    const termToExplain = targetConcept || concept;
    if (!termToExplain.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/explain-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paperText: paper.text,
          concept: termToExplain,
          targetAudience: audience,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to explain concept.');
      }

      setExplanation(data.explanation);
      if (targetConcept) setConcept(targetConcept);
    } catch (err: any) {
      console.error('Explain concept error:', err);
      setError(err.message || 'Error communicating with AI Assistant.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Concept Search Card */}
      <div className="bg-gradient-to-r from-amber-50/90 via-white to-pink-50/90 rounded-3xl p-6 border border-amber-200/70 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-amber-100 rounded-xl text-amber-800">
            <Lightbulb className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-base font-bold text-slate-900">Explain Complex Paper Concepts</h3>
            <p className="text-xs text-slate-500">
              Break down intricate math equations, algorithms, or domain jargon into clear analogies.
            </p>
          </div>
        </div>

        {/* Search Input & Audience Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              placeholder="Type any concept or jargon (e.g., Scaled Dot-Product Attention)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-300 shadow-2xs"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value as any)}
              className="px-3 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              <option value="Beginner">Level: ELI5 Beginner</option>
              <option value="Undergraduate">Level: Undergraduate</option>
              <option value="PhD Specialist">Level: PhD Specialist</option>
            </select>

            <button
              onClick={() => handleExplain()}
              disabled={isLoading || !concept.trim()}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 text-white font-semibold text-xs rounded-2xl shadow-sm shadow-amber-400/30 hover:opacity-95 transition-all disabled:opacity-50 flex items-center gap-1.5 shrink-0"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>Explain</span>
            </button>
          </div>
        </div>

        {/* Quick Suggested Concepts */}
        <div className="flex items-center gap-2 flex-wrap pt-2">
          <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
            Quick Terms:
          </span>
          {sampleSuggestions.map((term, i) => (
            <button
              key={i}
              onClick={() => handleExplain(term)}
              className="px-2.5 py-1 bg-white hover:bg-amber-100/70 border border-amber-200/80 rounded-xl text-xs font-medium text-slate-700 hover:text-amber-900 transition-colors"
            >
              + {term}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-2xl">
          {error}
        </div>
      )}

      {/* Explanation Results */}
      {explanation && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-pink-100">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              Concept: {explanation.concept}
            </h4>
            <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full">
              {audience} Depth
            </span>
          </div>

          {/* Simple Explanation (ELI5) */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-2">
            <div className="flex items-center gap-2 text-pink-600 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Simple Overview (Explain Like I'm 5)
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {explanation.simpleExplanation}
            </p>
          </div>

          {/* Real-World Analogy */}
          <div className="bg-gradient-to-r from-purple-50 via-white to-pink-50 rounded-3xl p-6 border border-purple-100/80 shadow-2xs space-y-2">
            <div className="flex items-center gap-2 text-purple-700 font-bold text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              Real-World Analogy
            </div>
            <p className="text-xs text-purple-900 italic leading-relaxed">
              "{explanation.analogy}"
            </p>
          </div>

          {/* Technical Deep Dive */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-2">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-xs uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-slate-600" />
              Technical Deep Dive ({audience})
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-normal whitespace-pre-line">
              {explanation.deepDive}
            </p>

            {explanation.keyTerms?.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                <span className="text-[11px] text-slate-400 font-semibold">Related Terms:</span>
                {explanation.keyTerms.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[11px] font-medium">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
