import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to safely initialize and retrieve Gemini API client
let aiInstance: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// REST APIs for AI Modules
app.post('/api/ai/chat', async (req, res) => {
  const { message, role, context } = req.body;
  const ai = getAiClient();

  if (!ai) {
    // Elegant fallback simulation if API key is not configured yet
    return res.json({
      reply: `[Simulated Assistant Response - Configure GEMINI_API_KEY in Secrets for live AI]\n\nHello! As the Nuru Njema Schools AI Assistant, I can see you are logged in as a **${role}**. \n\nYour message: "${message}"\n\nI am here to assist you with e-learning, academic records, timetable information, fees calculations, or syllabus queries. Please let me know how I can help you today!`
    });
  }

  try {
    const prompt = `You are a helpful AI Assistant for Nuru Njema Schools in Tanzania. 
    The user role is ${role}. 
    Context details: ${JSON.stringify(context || {})}
    User asks: "${message}"
    Provide a professional, concise, and helpful response. If applicable, recommend study tips, curriculum guidelines, or next steps in Swahili and English.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    res.json({
      reply: `I encountered an error connecting to my cognitive model: ${error.message}. Let me help you with standard school info instead.`
    });
  }
});

app.post('/api/ai/analyze-results', async (req, res) => {
  const { studentName, currentClass, subjectMarks } = req.body;
  const ai = getAiClient();

  if (!ai) {
    return res.json({
      analysis: `### Nuru Njema Schools AI Result Analysis (Simulated)
**Student Name:** ${studentName}  
**Class:** ${currentClass}

1. **Academic Strength:** Excellent grades in core sciences.
2. **Areas for Improvement:** Mathematics shows average performance. Focused practice in trigonometry and algebra is recommended.
3. **Recommendation:** Attend the upcoming Saturday algebra remedial block. Maintain a daily study log of at least 1.5 hours.`
    });
  }

  try {
    const prompt = `Perform a detailed academic analysis for Tanzanian student ${studentName} in class ${currentClass}. 
    Marks: ${JSON.stringify(subjectMarks)}. 
    Highlight key strengths, areas requiring remediation, and specific study recommendations. Return the response in clean Markdown formatting.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    res.json({ analysis: response.text });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/ai/predict-performance', async (req, res) => {
  const { studentName, attendance, averageMarks, level } = req.body;
  const ai = getAiClient();

  if (!ai) {
    const passProb = averageMarks > 60 ? 94 : 68;
    return res.json({
      prediction: `### Performance & Attendance Predictor (Simulated)
**Student Name:** ${studentName}  
**Attendance Rate:** ${attendance}% | **Average Score:** ${averageMarks}%

- **Next Exam Pass Probability:** **${passProb}%**
- **NECTA Grade Forecast:** Likely **Division I** or **II** based on current trajectory.
- **Attendance Risk:** Low. Your attendance of ${attendance}% is highly positive and correlates with high retention.
- **Recommendations:** Focus on revision of past NECTA papers. Set up a peer-to-peer study group.`
    });
  }

  try {
    const prompt = `Predict future exam and NECTA performance for student ${studentName}. 
    Attendance: ${attendance}%, Average Class Score: ${averageMarks}%, Level: ${level}.
    Assess academic failure risks, provide a pass probability percentage, and outline tailored intervention recommendations in clear Markdown format.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    res.json({ prediction: response.text });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/ai/generate-homework', async (req, res) => {
  const { subject, currentClass, topic } = req.body;
  const ai = getAiClient();

  if (!ai) {
    return res.json({
      homework: `### Dynamic Homework Generator (Simulated)
**Subject:** ${subject} | **Class:** ${currentClass} | **Topic:** ${topic || 'General Review'}

1. **Question 1 (Definition):** Define ${topic || 'the main concept'} and give two real-life examples from Tanzania. (5 Marks)
2. **Question 2 (Application):** Solve or explain why this topic is essential in modern industry or daily commerce. (10 Marks)
3. **Question 3 (Challenge):** Formulate a hypothesis or critical response arguing for its environmental impact. (10 Marks)`
    });
  }

  try {
    const prompt = `As a School Teacher at Nuru Njema Schools, generate a Homework Assignment with 3 diverse questions for class "${currentClass}" on the subject "${subject}" specifically on the topic "${topic || 'General Syllabus'}". Include marking criteria and grading guidelines in clean Markdown format.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
    });

    res.json({ homework: response.text });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Start server and attach Vite middleware / production handlers
async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server successfully started on http://localhost:${PORT}`);
  });
}

startServer();
