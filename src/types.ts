export interface ResearchPaper {
  id: string;
  title: string;
  authors?: string[];
  abstract?: string;
  uploadedAt: string;
  fileSize?: string;
  pageCount?: number;
  wordCount?: number;
  text: string;
  isSample?: boolean;
}

export interface PaperSummary {
  shortSummary: string;
  keyTakeaways: string[];
  detailedSummary: {
    backgroundAndMotivation: string;
    coreMethodology: string;
    experimentalResults: string;
    conclusionAndImpact: string;
  };
}

export interface KeyFinding {
  title: string;
  category: 'Methodology' | 'Result' | 'Theoretical Insight' | 'Dataset';
  description: string;
  impactScore?: number; // 1-10
}

export interface ResearchGap {
  area: string;
  limitation: string;
  severity: 'High' | 'Medium' | 'Low';
  description: string;
}

export interface FutureWorkSuggestion {
  title: string;
  potentialApproach: string;
  expectedImpact: string;
  feasibility: 'High' | 'Medium' | 'Challenging';
}

export interface ConceptExplanation {
  concept: string;
  simpleExplanation: string; // ELI5
  deepDive: string;
  analogy: string;
  keyTerms: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Flashcard {
  id: number;
  front: string;
  back: string;
  category: string;
  hint?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  institution: string;
  savedPapersCount: number;
}
