import React from 'react';
import { Sparkles, BookOpen, Upload, Lightbulb, Award, Compass, MessageSquare, Brain, Download, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { ResearchPaper } from '../types';

interface LandingPageProps {
  onGetStarted: () => void;
  onSelectSample: (paper: ResearchPaper) => void;
  samplePapers: ResearchPaper[];
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onGetStarted,
  onSelectSample,
  samplePapers,
}) => {
  const features = [
    {
      icon: Sparkles,
      title: 'Short & Detailed AI Summaries',
      description: 'Instant executive summaries, 4 key takeaways, and breakdown of motivation, methodology, results, and conclusion.',
      color: 'from-pink-100 to-rose-100 text-pink-700',
    },
    {
      icon: Lightbulb,
      title: 'Multi-Level Concept Explainer',
      description: 'Translate complex math equations and domain jargon into ELI5 analogies, undergraduate deep dives, or specialist reviews.',
      color: 'from-amber-100 to-yellow-100 text-amber-800',
    },
    {
      icon: Award,
      title: 'Key Findings Extraction',
      description: 'Structured scientific contributions categorized by methodology, empirical results, and theoretical insights with impact ratings.',
      color: 'from-purple-100 to-indigo-100 text-purple-700',
    },
    {
      icon: Compass,
      title: 'Research Gaps & Future Work',
      description: 'Uncover dataset biases, computational limitations, and receive actionable thesis proposals for future research.',
      color: 'from-emerald-100 to-teal-100 text-emerald-800',
    },
    {
      icon: MessageSquare,
      title: 'Grounded Paper Chat (Q&A)',
      description: 'Ask anything about hyper-parameters, hardware setups, or baseline comparisons with strict paper citations.',
      color: 'from-pink-100 to-purple-100 text-pink-700',
    },
    {
      icon: Brain,
      title: 'Quizzes & 3D Flashcards',
      description: 'Test your understanding with auto-generated multiple choice quizzes and flip flashcards with spaced repetition difficulty tags.',
      color: 'from-amber-100 to-pink-100 text-amber-900',
    },
  ];

  return (
    <div className="space-y-16 pb-16 animate-fade-in">
      {/* Hero Section */}
      <section className="relative text-center pt-8 pb-12 px-4 space-y-6 max-w-4xl mx-auto">
        {/* Soft Background Glowing Blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-pink-200/40 via-purple-200/30 to-amber-200/40 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-100/90 via-purple-100/70 to-amber-100/80 border border-pink-200/60 shadow-xs">
          <Sparkles className="w-4 h-4 text-pink-600 animate-spin" />
          <span className="text-xs font-bold text-slate-800 tracking-wide uppercase">
            Next-Gen AI Research Assistant
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight tracking-tight">
          Supercharge Your Literature Review with{' '}
          <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
            AI Precision
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
          Upload any PDF research paper to extract summaries, explain complex equations, identify research gaps, ask grounded Q&A, and practice revision quizzes.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={onGetStarted}
            className="px-6 py-3.5 bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 text-white font-bold text-sm rounded-2xl shadow-md shadow-pink-500/20 hover:opacity-95 hover:scale-102 transition-all flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Paper PDF</span>
          </button>

          {samplePapers[0] && (
            <button
              onClick={() => onSelectSample(samplePapers[0])}
              className="px-6 py-3.5 bg-white/90 hover:bg-white text-slate-800 border border-pink-200 font-bold text-sm rounded-2xl shadow-2xs hover:shadow-sm transition-all flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Try Demo Paper</span>
            </button>
          )}
        </div>

        {/* Quick Highlights */}
        <div className="flex items-center justify-center gap-6 pt-6 text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Zero Storage Traps
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-pink-500" />
            Gemini 3.6 Flash Powered
          </span>
          <span className="flex items-center gap-1.5">
            <Download className="w-4 h-4 text-purple-500" />
            One-Click PDF Export
          </span>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="max-w-6xl mx-auto px-4 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">
            Complete Toolkit for Modern Academics & Engineers
          </h2>
          <p className="text-xs text-slate-500">
            From quick abstracts to thesis extension proposals in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs hover:border-pink-300 hover:shadow-md transition-all space-y-3 group"
              >
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${feat.color} flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-pink-600 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Benchmark Demo Papers */}
      <section className="max-w-4xl mx-auto px-4 space-y-4">
        <div className="bg-gradient-to-r from-amber-50/90 via-white to-pink-50/90 rounded-3xl p-6 border border-amber-200/70 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Instant Demo Papers</h3>
              <p className="text-xs text-slate-500">
                Don't have a PDF ready? Explore these pre-indexed landmark research papers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {samplePapers.map((paper) => (
              <div
                key={paper.id}
                onClick={() => onSelectSample(paper)}
                className="p-4 bg-white/90 hover:bg-white border border-amber-100 hover:border-pink-300 rounded-2xl cursor-pointer shadow-2xs hover:shadow-md transition-all flex items-start justify-between gap-3 group"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-md uppercase">
                    Landmark Paper
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-pink-600 transition-colors line-clamp-1">
                    {paper.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    {paper.abstract}
                  </p>
                </div>

                <div className="p-2 rounded-xl bg-pink-50 text-pink-600 group-hover:bg-pink-500 group-hover:text-white transition-colors shrink-0 self-center">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
