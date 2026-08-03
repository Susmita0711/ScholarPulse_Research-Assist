import express from "express";
import path from "path";
import multer from "multer";
import { createRequire } from "module";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const app = express();
const PORT = 3000;

// Middleware for JSON body parsing
app.use(express.json({ limit: "20mb" }));

// Configure multer for PDF uploads in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB limit
});

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Helper function to extract or parse JSON response safely
function parseGeminiJson<T>(text: string | undefined, fallback: T): T {
  if (!text) return fallback;
  try {
    const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(cleanText) as T;
  } catch (err) {
    console.error("Failed to parse Gemini JSON output:", err, text);
    return fallback;
  }
}

// Default Sample Papers for instant preview
const SAMPLE_PAPERS = [
  {
    id: "sample-attention-17",
    title: "Attention Is All You Need",
    authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar", "Jakob Uszkoreit", "Llion Jones", "Aidan N. Gomez", "Łukasz Kaiser", "Illia Polosukhin"],
    abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks in an encoder-decoder configuration. We propose the Transformer, a novel network architecture based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
    uploadedAt: new Date().toISOString().split("T")[0],
    fileSize: "1.2 MB",
    pageCount: 15,
    wordCount: 4200,
    isSample: true,
    text: `
Title: Attention Is All You Need
Authors: Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin

Abstract:
The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train. Our model achieves 28.4 BLEU on the WMT 2014 English-to-German translation task, improving over the existing best results, including ensembles, by over 2 BLEU. On the WMT 2014 English-to-French translation task, our model establishes a new single-model state-of-the-art BLEU score of 41.8 after training for 3.5 days on eight GPUs, a small fraction of the training costs of the best models from the literature. We show that the Transformer generalizes well to other tasks by applying it successfully to English constituency parsing with large and limited training data.

1. Introduction:
Recurrent neural networks, particularly long short-term memory (LSTM) and gated recurrent (GRU) neural networks, have been firmly established as state of the art approaches in sequence modeling and transduction problems such as language modeling and machine translation. Recurrent models typically factor computation along the symbol positions of the input and output sequences. Aligning the positions to steps in computation time, they generate a sequence of hidden states h_t, as a function of the previous hidden state h_{t-1} and the input for position t. This inherently sequential nature precludes parallelization within training examples, which becomes critical at longer sequence lengths, as memory constraints limit batching across examples.

Attention mechanisms have become an integral part of compelling sequence modeling and transduction models in various tasks, allowing modeling of dependencies without regard to their distance in the input or output sequences. In all but a few cases, however, such attention mechanisms are used in conjunction with a recurrent network.

In this work we propose the Transformer, a model architecture eschewing recurrence and instead relying entirely on an attention mechanism to draw global dependencies between input and output. The Transformer allows for significantly more parallelization and can reach a new state of the art in translation quality after being trained for as little as twelve hours on eight P100 GPUs.

2. Model Architecture:
Most competitive neural sequence transduction models have an encoder-decoder structure. Here, the encoder maps an input sequence of symbol representations (x_1, ..., x_n) to a sequence of continuous representations z = (z_1, ..., z_n). Given z, the decoder then generates an output sequence (y_1, ..., y_m) of symbols one element at a time. At each step the model is auto-regressive, consuming the previously generated symbols as additional input when generating the next.

The Transformer follows this overall architecture using stacked Self-Attention and Point-wise, Fully Connected layers for both the encoder and decoder.

Encoder: The encoder is composed of a stack of N = 6 identical layers. Each layer has two sub-layers. The first is a multi-head self-attention mechanism, and the second is a simple, position-wise fully connected feed-forward network. We employ a residual connection around each of the two sub-layers, followed by layer normalization.

Decoder: The decoder is also composed of a stack of N = 6 identical layers. In addition to the two sub-layers in each encoder layer, the decoder inserts a third sub-layer, which performs multi-head attention over the output of the encoder stack. We also modify the self-attention sub-layer in the decoder stack to prevent positions from attending to subsequent positions.

Attention:
An attention function can be described as mapping a query and a set of key-value pairs to an output, where the query, keys, values, and output are all vectors. The output is computed as a weighted sum of the values, where the weight assigned to each value is computed by a compatibility function of the query with the corresponding key.

Scaled Dot-Product Attention:
Attention(Q, K, V) = softmax( (Q * K^T) / sqrt(d_k) ) * V

Multi-Head Attention:
Instead of performing a single attention function with d_model-dimensional keys, values and queries, we found it beneficial to linearly project the queries, keys and values h times with different, learned linear projections to d_k, d_k and d_v dimensions, respectively.

Positional Encoding:
Since our model contains no recurrence and no convolution, in order for the model to make use of the order of the sequence, we must inject some information about the relative or absolute position of the tokens in the sequence. To this end, we add 'positional encodings' to the input embeddings at the bottoms of the encoder and decoder stacks. We use sine and cosine functions of different frequencies.

3. Results & Performance:
On the WMT 2014 English-to-German translation task, the big transformer model achieves 28.4 BLEU. On WMT 2014 English-to-French, it reaches 41.8 BLEU. Training took 3.5 days on 8 NVIDIA P100 GPUs, which is significantly faster and cheaper than prior RNN/ConvNet architectures.
    `,
  },
  {
    id: "sample-climate-ai-24",
    title: "GraphCast: High-resolution Global Weather Forecasting with Machine Learning",
    authors: ["Remi Lam", "Alvaro Sanchez-Gonzalez", "Matthew Willson", "Peter Battaglia", "DeepMind Team"],
    abstract: "Global medium-range weather forecasting is critical to decision-making across industry and society. We introduce GraphCast, a machine learning-based weather forecasting system trained on ERA5 reanalysis data, predicting hundreds of weather variables worldwide in under 60 seconds.",
    uploadedAt: new Date().toISOString().split("T")[0],
    fileSize: "2.4 MB",
    pageCount: 22,
    wordCount: 6100,
    isSample: true,
    text: `
Title: GraphCast: High-resolution Global Weather Forecasting with Machine Learning
Authors: Remi Lam, Alvaro Sanchez-Gonzalez, Matthew Willson, Peter Battaglia, DeepMind Team

Abstract:
Global medium-range weather forecasting is critical for agriculture, energy grid management, disaster preparation, and everyday human activities. Traditional Numerical Weather Prediction (NWP) systems rely on heavy physics-based partial differential equations solved on supercomputers. We present GraphCast, a state-of-the-art graph neural network (GNN) autoregressive model trained directly on historical atmospheric reanalysis datasets (ERA5). GraphCast accurately predicts 227 surface and atmospheric variables at 0.25-degree spatial resolution globally (a 28x28 km grid) up to 10 days in advance in under 60 seconds on a single Google TPU v4 chip. Evaluated against operational high-resolution forecast models (HRES from ECMWF), GraphCast significantly outperforms conventional physics-based models on 90.3% of 1,380 verification targets.

1. Introduction:
Modern weather forecasting relies on Numerical Weather Prediction (NWP), which constructs mathematical models of fluid dynamics, thermodynamics, and radiative transfer. While NWP has advanced dramatically over recent decades, its computational requirements scale exponentially with spatial resolution and parameter count, restricting real-time ensemble forecasting and climate scenario projections.

GraphCast frames global weather prediction as a spatial graph neural network problem. The Earth's sphere is mapped onto a multi-mesh graph structure with multi-scale geodesic connections, overcoming spatial distortion at the poles.

2. Model Architecture:
GraphCast consists of three principal modules:
- Encoder: Maps 2D surface variables and 3D atmospheric variables from a regular latitude-longitude grid onto an icosahedral multi-mesh graph.
- Processor: Executes 16 message-passing GNN layers across the multi-mesh graph, capturing global and local fluid-dynamics interactions.
- Decoder: Maps updated node feature representations from the multi-mesh back to the latitude-longitude grid for the next 6-hour timestep.

3. Key Experimental Findings:
GraphCast achieves unprecedented speed and precision:
- Predicts severe weather events including tropical cyclone trajectories, atmospheric rivers, and extreme heatwaves with greater lead time and lower spatial error than ECMWF HRES.
- Reduces compute costs by orders of magnitude: 1 minute on 1 TPU v4 versus several hours on thousands of CPU cores.
- Demonstrates strong generalization across unseen extreme weather regimes.

4. Research Gaps & Limitations:
- GraphCast is trained on ERA5 reanalysis data rather than raw sensor observations (satellites, radar, weather balloons), relying on an initial assimilation phase by physical NWP.
- Does not explicitly enforce exact physical conservation laws (mass, energy, momentum), which can lead to slight drift over 30+ day climate projections.
    `,
  }
];

// --- BACKEND API ENDPOINTS ---

// GET /api/sample-papers
app.get("/api/sample-papers", (req, res) => {
  res.json({ success: true, papers: SAMPLE_PAPERS });
});

// POST /api/upload-pdf
app.post("/api/upload-pdf", upload.single("pdfFile"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No PDF file provided." });
    }

    // Parse PDF buffer
    const parsedPdf = await pdfParse(req.file.buffer);
    const rawText = parsedPdf.text || "";

    if (!rawText.trim()) {
      return res.status(400).json({
        error: "Could not extract readable text from this PDF. Please ensure it is a text-based paper and not a scanned image.",
      });
    }

    const wordCount = rawText.trim().split(/\s+/).length;
    const originalName = req.file.originalname.replace(/\.pdf$/i, "");
    
    // Clean Title fallback
    let extractedTitle = originalName;
    const lines = rawText.split("\n").map(l => l.trim()).filter(Boolean);
    if (lines.length > 0) {
      // Pick first meaningful line as candidate title if available
      extractedTitle = lines[0].length > 100 ? lines[0].substring(0, 100) + "..." : lines[0];
    }

    const paper = {
      id: "paper-" + Date.now(),
      title: extractedTitle,
      fileSize: (req.file.size / (1024 * 1024)).toFixed(2) + " MB",
      pageCount: parsedPdf.numpages || 1,
      wordCount: wordCount,
      uploadedAt: new Date().toISOString().split("T")[0],
      text: rawText,
      isSample: false,
    };

    res.json({ success: true, paper });
  } catch (error: any) {
    console.error("PDF upload error:", error);
    res.status(500).json({ error: "Failed to process PDF file: " + (error?.message || "Unknown error") });
  }
});

// POST /api/summarize
app.post("/api/summarize", async (req, res) => {
  try {
    const { paperText, title } = req.body;
    if (!paperText) return res.status(400).json({ error: "paperText is required" });

    const prompt = `You are a world-class research scholar and science communicator. Analyze the following research paper titled "${title || 'Research Paper'}" and provide a comprehensive structured summary.

Return ONLY a valid JSON object matching this schema:
{
  "shortSummary": "A crisp, 2-3 sentence executive summary explaining the paper's main core thesis and breakthrough.",
  "keyTakeaways": [
    "Key Takeaway 1",
    "Key Takeaway 2",
    "Key Takeaway 3",
    "Key Takeaway 4"
  ],
  "detailedSummary": {
    "backgroundAndMotivation": "Explanation of the research problem, existing limitations in the field, and why this paper was written.",
    "coreMethodology": "Detailed breakdown of the novel architecture, algorithm, experimental setup, or mathematical framework introduced.",
    "experimentalResults": "Key benchmark performance, accuracy/BLEU/speed metrics, datasets used, and quantitative comparisons.",
    "conclusionAndImpact": "Main conclusions drawn by the authors and the potential broader impact on academia and industry."
  }
}

Research Paper Content:
${paperText.substring(0, 18000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const summaryData = parseGeminiJson(response.text, {
      shortSummary: "Summary generated from research paper.",
      keyTakeaways: ["Breakthrough architecture introduced.", "Tested on standard benchmark datasets.", "Demonstrates competitive efficiency."],
      detailedSummary: {
        backgroundAndMotivation: "Addressed limitations in prior neural architectures.",
        coreMethodology: "Introduced attention/GNN mechanisms.",
        experimentalResults: "Outperformed baseline benchmarks.",
        conclusionAndImpact: "Significant advancement in AI sequence and spatial modeling."
      }
    });

    res.json({ success: true, summary: summaryData });
  } catch (error: any) {
    console.error("Summarize error:", error);
    res.status(500).json({ error: "Failed to generate paper summary." });
  }
});

// POST /api/explain-concept
app.post("/api/explain-concept", async (req, res) => {
  try {
    const { paperText, concept, targetAudience = "Undergraduate" } = req.body;
    if (!paperText || !concept) return res.status(400).json({ error: "paperText and concept are required" });

    const prompt = `You are an expert professor and clear communicator. Explain the concept "${concept}" as referenced or used in the attached research paper. Target audience depth: ${targetAudience}.

Return ONLY a valid JSON object with the following fields:
{
  "concept": "${concept}",
  "simpleExplanation": "An intuitive, accessible 2-paragraph ELI5 (Explain Like I'm 5) explanation suitable for a general audience.",
  "deepDive": "A technical, rigorous analysis with equations or procedural steps if relevant, tailored to ${targetAudience} level.",
  "analogy": "A memorable real-world analogy to make the concept stick effortlessly.",
  "keyTerms": ["Term 1", "Term 2", "Term 3"]
}

Paper Context:
${paperText.substring(0, 15000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const explanation = parseGeminiJson(response.text, {
      concept,
      simpleExplanation: `Explanation of ${concept} in simple terms based on paper content.`,
      deepDive: `Deep technical analysis of ${concept}.`,
      analogy: "Like a orchestra conductor directing specialized musicians.",
      keyTerms: [concept, "Architecture", "Parameter"]
    });

    res.json({ success: true, explanation });
  } catch (error: any) {
    console.error("Explain concept error:", error);
    res.status(500).json({ error: "Failed to generate concept explanation." });
  }
});

// POST /api/extract-findings
app.post("/api/extract-findings", async (req, res) => {
  try {
    const { paperText } = req.body;
    if (!paperText) return res.status(400).json({ error: "paperText is required" });

    const prompt = `Extract 4 to 6 key scientific findings and technical contributions from this research paper.

Return ONLY a valid JSON array of objects matching this schema:
[
  {
    "title": "Finding Title",
    "category": "Methodology" | "Result" | "Theoretical Insight" | "Dataset",
    "description": "Clear explanation of what was discovered, proven, or built.",
    "impactScore": 9
  }
]

Paper Content:
${paperText.substring(0, 16000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
              impactScore: { type: Type.NUMBER }
            },
            required: ["title", "category", "description"]
          }
        }
      },
    });

    const findings = parseGeminiJson(response.text, []);
    res.json({ success: true, findings });
  } catch (error: any) {
    console.error("Extract findings error:", error);
    res.status(500).json({ error: "Failed to extract key findings." });
  }
});

// POST /api/find-gaps
app.post("/api/find-gaps", async (req, res) => {
  try {
    const { paperText } = req.body;
    if (!paperText) return res.status(400).json({ error: "paperText is required" });

    const prompt = `Critically evaluate this research paper to identify 3 to 5 critical research gaps, methodological assumptions, dataset constraints, or unaddressed edge cases.

Return ONLY a valid JSON array of objects matching this schema:
[
  {
    "area": "Area / Domain Name",
    "limitation": "Brief limitation statement",
    "severity": "High" | "Medium" | "Low",
    "description": "Thorough critique explaining why this gap exists and how it affects generalization or real-world adoption."
  }
]

Paper Content:
${paperText.substring(0, 16000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              area: { type: Type.STRING },
              limitation: { type: Type.STRING },
              severity: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["area", "limitation", "severity", "description"]
          }
        }
      },
    });

    const gaps = parseGeminiJson(response.text, []);
    res.json({ success: true, gaps });
  } catch (error: any) {
    console.error("Find gaps error:", error);
    res.status(500).json({ error: "Failed to identify research gaps." });
  }
});

// POST /api/future-work
app.post("/api/future-work", async (req, res) => {
  try {
    const { paperText } = req.body;
    if (!paperText) return res.status(400).json({ error: "paperText is required" });

    const prompt = `Based on the findings and limitations of this research paper, suggest 4 inspiring future research projects or extension ideas that master's or PhD students could build upon.

Return ONLY a valid JSON array of objects matching this schema:
[
  {
    "title": "Future Project Title",
    "potentialApproach": "Concrete technical methodology or proposed experiment design.",
    "expectedImpact": "Why this extension would advance the state of the art.",
    "feasibility": "High" | "Medium" | "Challenging"
  }
]

Paper Content:
${paperText.substring(0, 16000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              potentialApproach: { type: Type.STRING },
              expectedImpact: { type: Type.STRING },
              feasibility: { type: Type.STRING }
            },
            required: ["title", "potentialApproach", "expectedImpact", "feasibility"]
          }
        }
      },
    });

    const suggestions = parseGeminiJson(response.text, []);
    res.json({ success: true, suggestions });
  } catch (error: any) {
    console.error("Future work error:", error);
    res.status(500).json({ error: "Failed to generate future work suggestions." });
  }
});

// POST /api/chat
app.post("/api/chat", async (req, res) => {
  try {
    const { paperText, messages, query } = req.body;
    if (!paperText || !query) return res.status(400).json({ error: "paperText and query are required" });

    const systemInstruction = `You are a research assistant answering user questions strictly grounded in the attached paper text.
If the answer is directly supported by the text, cite relevant sections or concepts.
If something is not directly covered in the paper, clarify what the paper specifies vs general domain knowledge.
Be clear, accurate, concise, and helpful.`;

    const chatHistory = (messages || []).map((m: any) => `${m.role.toUpperCase()}: ${m.content}`).join("\n");

    const prompt = `${systemInstruction}

PAPER CONTENT:
${paperText.substring(0, 18000)}

CONVERSATION HISTORY:
${chatHistory}

USER QUESTION:
${query}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ success: true, answer: response.text || "No response generated." });
  } catch (error: any) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Failed to generate answer for paper Q&A." });
  }
});

// POST /api/generate-quiz
app.post("/api/generate-quiz", async (req, res) => {
  try {
    const { paperText } = req.body;
    if (!paperText) return res.status(400).json({ error: "paperText is required" });

    const prompt = `Generate a 5-question multiple choice quiz testing comprehension of this research paper's core ideas, methodology, and experimental findings.

Return ONLY a valid JSON array of objects matching this schema:
[
  {
    "id": 1,
    "question": "Clear question text?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswerIndex": 0,
    "explanation": "Detailed explanation of why this answer is correct based on the paper."
  }
]

Paper Content:
${paperText.substring(0, 16000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswerIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING }
            },
            required: ["id", "question", "options", "correctAnswerIndex", "explanation"]
          }
        }
      },
    });

    const quiz = parseGeminiJson(response.text, []);
    res.json({ success: true, quiz });
  } catch (error: any) {
    console.error("Generate quiz error:", error);
    res.status(500).json({ error: "Failed to generate quiz." });
  }
});

// POST /api/generate-flashcards
app.post("/api/generate-flashcards", async (req, res) => {
  try {
    const { paperText } = req.body;
    if (!paperText) return res.status(400).json({ error: "paperText is required" });

    const prompt = `Generate 6 interactive revision flashcards highlighting key concepts, equations, or results from this research paper.

Return ONLY a valid JSON array of objects matching this schema:
[
  {
    "id": 1,
    "front": "Question or Term on Front of Card",
    "back": "Clear concise answer or definition on Back of Card",
    "category": "Architecture" | "Methodology" | "Results" | "Concepts",
    "hint": "Optional helpful memory aid"
  }
]

Paper Content:
${paperText.substring(0, 16000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              front: { type: Type.STRING },
              back: { type: Type.STRING },
              category: { type: Type.STRING },
              hint: { type: Type.STRING }
            },
            required: ["id", "front", "back", "category"]
          }
        }
      },
    });

    const flashcards = parseGeminiJson(response.text, []);
    res.json({ success: true, flashcards });
  } catch (error: any) {
    console.error("Generate flashcards error:", error);
    res.status(500).json({ error: "Failed to generate flashcards." });
  }
});

// Start Express + Vite Server
async function startServer() {
  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
