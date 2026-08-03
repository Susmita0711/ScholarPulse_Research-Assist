import React, { useState, useEffect } from 'react';
import { HelpCircle, Brain, RefreshCw, Loader2, CheckCircle, XCircle, RotateCw, Trophy, Sparkles, ChevronRight, ChevronLeft, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QuizQuestion, Flashcard, ResearchPaper } from '../types';

interface StudyTabProps {
  paper: ResearchPaper;
}

export const StudyTab: React.FC<StudyTabProps> = ({ paper }) => {
  const [activeSubTab, setActiveSubTab] = useState<'quiz' | 'flashcards'>('quiz');

  // Quiz state
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);

  // Flashcards state
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isLoadingFlashcards, setIsLoadingFlashcards] = useState(false);

  useEffect(() => {
    fetchQuiz();
    fetchFlashcards();
  }, [paper.id]);

  const fetchQuiz = async () => {
    setIsLoadingQuiz(true);
    setUserAnswers({});
    setIsQuizSubmitted(false);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paperText: paper.text }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setQuizQuestions(data.quiz || []);
      }
    } catch (err) {
      console.error('Quiz error:', err);
    } finally {
      setIsLoadingQuiz(false);
    }
  };

  const fetchFlashcards = async () => {
    setIsLoadingFlashcards(true);
    setCardIndex(0);
    setIsFlipped(false);
    setShowHint(false);

    try {
      const response = await fetch('/api/generate-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paperText: paper.text }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setFlashcards(data.flashcards || []);
      }
    } catch (err) {
      console.error('Flashcards error:', err);
    } finally {
      setIsLoadingFlashcards(false);
    }
  };

  const handleSelectAnswer = (qId: number, optionIdx: number) => {
    if (isQuizSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswerIndex) {
        score += 1;
      }
    });

    setQuizScore(score);
    setIsQuizSubmitted(true);

    if (score >= Math.ceil(quizQuestions.length * 0.8)) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCardIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCardIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Sub-tab Navigation Header */}
      <div className="flex items-center justify-between bg-white/80 backdrop-blur-md rounded-3xl p-4 border border-pink-100/70 shadow-2xs">
        <div className="flex bg-slate-100/80 p-1 rounded-2xl">
          <button
            onClick={() => setActiveSubTab('quiz')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeSubTab === 'quiz'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-pink-500" />
            Interactive Quiz
          </button>
          <button
            onClick={() => setActiveSubTab('flashcards')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeSubTab === 'flashcards'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Brain className="w-4 h-4 text-amber-500" />
            Revision Flashcards
          </button>
        </div>

        <button
          onClick={activeSubTab === 'quiz' ? fetchQuiz : fetchFlashcards}
          disabled={isLoadingQuiz || isLoadingFlashcards}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-pink-50 hover:bg-pink-100 text-pink-700 text-xs font-semibold rounded-xl transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoadingQuiz || isLoadingFlashcards ? 'animate-spin' : ''}`} />
          Regenerate {activeSubTab === 'quiz' ? 'Quiz' : 'Flashcards'}
        </button>
      </div>

      {/* QUIZ SUB-TAB */}
      {activeSubTab === 'quiz' && (
        <div className="space-y-6">
          {isLoadingQuiz ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-3 bg-white/60 rounded-3xl border border-pink-100">
              <Loader2 className="w-8 h-8 text-pink-500 animate-spin" />
              <p className="text-xs font-semibold text-slate-600">Formulating comprehension quiz questions...</p>
            </div>
          ) : (
            <>
              {isQuizSubmitted && (
                <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-amber-100 rounded-3xl p-6 border border-pink-200 text-center space-y-2">
                  <div className="w-12 h-12 bg-white rounded-2xl mx-auto flex items-center justify-center text-amber-500 shadow-2xs">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Quiz Completed! Score: {quizScore} / {quizQuestions.length}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {quizScore === quizQuestions.length
                      ? 'Mastery achieved! You fully understood the core tenets of this paper.'
                      : 'Great effort! Review the detailed answer explanations below.'}
                  </p>
                </div>
              )}

              <div className="space-y-4">
                {quizQuestions.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-2xs space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-sm font-bold text-slate-900">
                        {qIdx + 1}. {q.question}
                      </h4>
                      {isQuizSubmitted && (
                        <span className="shrink-0">
                          {userAnswers[q.id] === q.correctAnswerIndex ? (
                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-500" />
                          )}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userAnswers[q.id] === optIdx;
                        const isCorrect = q.correctAnswerIndex === optIdx;

                        let style = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
                        if (isQuizSubmitted) {
                          if (isCorrect) style = 'bg-emerald-100 border-emerald-300 text-emerald-900 font-semibold';
                          else if (isSelected) style = 'bg-rose-100 border-rose-300 text-rose-900 font-semibold';
                        } else if (isSelected) {
                          style = 'bg-pink-100 border-pink-400 text-pink-900 font-semibold shadow-2xs';
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectAnswer(q.id, optIdx)}
                            className={`p-3 rounded-2xl border text-xs text-left transition-all ${style}`}
                          >
                            <span className="font-bold mr-1.5">{String.fromCharCode(65 + optIdx)}.</span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isQuizSubmitted && (
                      <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-2xl text-xs text-purple-900">
                        <span className="font-bold">Explanation:</span> {q.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {!isQuizSubmitted && quizQuestions.length > 0 && (
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleSubmitQuiz}
                    disabled={Object.keys(userAnswers).length < quizQuestions.length}
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 text-white font-bold text-xs rounded-2xl shadow-md shadow-pink-500/20 hover:opacity-95 transition-all disabled:opacity-50"
                  >
                    Submit Quiz Answers ({Object.keys(userAnswers).length}/{quizQuestions.length})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* FLASHCARDS SUB-TAB */}
      {activeSubTab === 'flashcards' && (
        <div className="space-y-6">
          {isLoadingFlashcards ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-3 bg-white/60 rounded-3xl border border-pink-100">
              <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
              <p className="text-xs font-semibold text-slate-600">Generating interactive study cards...</p>
            </div>
          ) : flashcards.length > 0 ? (
            <div className="max-w-xl mx-auto space-y-4">
              {/* Card Indicator */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-2">
                <span>
                  Card {cardIndex + 1} of {flashcards.length}
                </span>
                <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 rounded-full text-[10px] uppercase">
                  {flashcards[cardIndex].category}
                </span>
              </div>

              {/* Interactive Flip Card */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="relative h-72 w-full cursor-pointer perspective-1000 group"
              >
                <div
                  className={`w-full h-full rounded-3xl p-8 border border-pink-200/80 shadow-md transition-transform duration-500 flex flex-col justify-between items-center text-center ${
                    isFlipped
                      ? 'bg-gradient-to-br from-purple-50 via-white to-pink-50'
                      : 'bg-gradient-to-br from-amber-50/80 via-white to-pink-50/80'
                  }`}
                >
                  <div className="w-full flex items-center justify-between text-[11px] font-bold text-slate-400">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                      {isFlipped ? 'ANSWER / BACK' : 'QUESTION / FRONT'}
                    </span>
                    <span className="text-slate-400 font-medium text-[10px]">
                      Click to flip card
                    </span>
                  </div>

                  <div className="my-auto px-4">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {isFlipped ? flashcards[cardIndex].back : flashcards[cardIndex].front}
                    </h3>

                    {!isFlipped && showHint && flashcards[cardIndex].hint && (
                      <p className="mt-3 p-2 bg-amber-100/70 border border-amber-200 rounded-xl text-xs text-amber-900 font-medium animate-fade-in">
                        Hint: {flashcards[cardIndex].hint}
                      </p>
                    )}
                  </div>

                  <div className="w-full flex items-center justify-between text-xs text-slate-400">
                    {!isFlipped && flashcards[cardIndex].hint && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowHint(!showHint);
                        }}
                        className="text-pink-600 hover:underline font-semibold text-[11px] flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {showHint ? 'Hide Hint' : 'Reveal Hint'}
                      </button>
                    )}
                    <span className="ml-auto text-slate-400 text-[10px] flex items-center gap-1">
                      <RotateCw className="w-3 h-3" /> Flip
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={handlePrevCard}
                  className="p-3 bg-white hover:bg-slate-100 text-slate-700 rounded-2xl border border-slate-200 shadow-2xs font-semibold text-xs flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={handleNextCard}
                    className="px-4 py-2 bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold rounded-2xl transition-colors"
                  >
                    Hard (Review)
                  </button>
                  <button
                    onClick={handleNextCard}
                    className="px-4 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-bold rounded-2xl transition-colors"
                  >
                    Easy (Mastered)
                  </button>
                </div>

                <button
                  onClick={handleNextCard}
                  className="p-3 bg-white hover:bg-slate-100 text-slate-700 rounded-2xl border border-slate-200 shadow-2xs font-semibold text-xs flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};
