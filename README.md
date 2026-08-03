# ScholarPulse AI — Research Paper Assistant

An intelligent full-stack AI research assistant powered by **React, Express, PDF-Parse, Multer**, and the **Google Gemini 3.6 Flash API**. ScholarPulse AI transforms dense academic literature into crisp executive summaries, multi-tier concept explanations, structured key findings, gap analysis, grounded Q&A chat, and interactive quizzes and revision flashcards.

![Theme](https://img.shields.io/badge/UI-Premium_Light_Theme-f8bbd0)
![Model](https://img.shields.io/badge/AI-Google_Gemini_3.6_Flash-amber400)
![Stack](https://img.shields.io/badge/Stack-React_19_|_Express_|_Tailwind_v4-purple200)

---

## 🌟 Key Features

- **📄 Drag & Drop PDF Processing**: Upload research papers (up to 15MB) or choose pre-indexed benchmark papers (*Attention Is All You Need*, *GraphCast Weather AI*).
- **✨ Short & Detailed AI Summaries**: Crisp 2-sentence executive summary, 4 key takeaways, and deep dive into background, methodology, experimental results, and conclusion.
- **💡 Multi-Level Concept Explainer**: Translate equations, algorithms, or domain jargon into ELI5 (Beginner), Undergraduate, or PhD Specialist explanations with real-world analogies.
- **🔍 Key Findings Extraction**: Categorized scientific breakthroughs (Methodology, Empirical Results, Theoretical Insights) with impact ratings out of 10.
- **🎯 Research Gap & Future Work Analysis**: Uncover dataset limitations, computational bottlenecks, and actionable thesis proposals for future study.
- **💬 Grounded Q&A Chat**: Interactive multi-turn chat grounded directly in the paper's extracted text.
- **🧠 Interactive Quizzes & 3D Flashcards**: Test comprehension with auto-generated multiple-choice quizzes (with instant feedback & celebratory confetti) and 3D flip flashcards.
- **📥 One-Click PDF Export**: Download beautifully formatted summary reports using `jsPDF`.

---

## 🚀 Tech Stack

### Frontend
- **Framework**: React 18 / 19 + Vite
- **Styling**: Tailwind CSS v4 (Soft pink `#F8BBD0`, warm yellow `#FFE082`, soft lavender `#EDE7F6`, glassmorphic cards)
- **Icons**: Lucide React
- **Animations & Effects**: Framer Motion & Canvas Confetti
- **Document Export**: jsPDF

### Backend
- **Server**: Node.js + Express
- **PDF Parser**: Multer (in-memory buffer handling) + `pdf-parse`
- **AI Engine**: `@google/genai` (Gemini 3.6 Flash)

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- A Google Gemini API Key

### Environment Setup
Create a `.env` or configure your environment variables:
```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

### Running Locally
```bash
# Install dependencies
npm install

# Start the dev server (Express + Vite)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Routes

| Method | Endpoint | Description |
| shadow | --- | --- |
| `GET` | `/api/sample-papers` | Retrieves pre-loaded landmark sample papers |
| `POST` | `/api/upload-pdf` | Parses uploaded PDF and returns structured paper object |
| `POST` | `/api/summarize` | Generates short & detailed AI summary |
| `POST` | `/api/explain-concept` | Multi-level concept explanation (ELI5 / Undergrad / PhD) |
| `POST` | `/api/extract-findings` | Extracts categorized scientific findings & impact scores |
| `POST` | `/api/find-gaps` | Identifies methodology gaps & dataset limitations |
| `POST` | `/api/future-work` | Formulates actionable thesis project proposals |
| `POST` | `/api/chat` | Grounded Q&A conversation with paper text context |
| `POST` | `/api/generate-quiz` | Formulates 5-question multiple choice quiz |
| `POST` | `/api/generate-flashcards` | Generates 3D revision flashcards |

---

## 📄 License
Apache-2.0 License
