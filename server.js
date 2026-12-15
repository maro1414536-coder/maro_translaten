const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');

dotenv.config();

const app = express();

app.use(cors({
  origin: 'https://maro1414536-coder.github.io'
}));

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get('/health', (req, res) => {
  res.json({
    status: 'MARO server is running'
  });
});

app.post('/api/translate', async (req, res) => {
  try {
    const { text, from, to, style, dialect } = req.body;

    if (!text || !from || !to) {
      return res.status(400).json({
        error: 'Missing translation data'
      });
    }

    const prompt = `
Translate the following text from ${from} to ${to}.
Style: ${style || 'natural'}.
Dialect: ${dialect || 'standard'}.
Preserve the original meaning and tone.
Return only the translation.

Text:
${text}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt
    });

    res.json({
      translation: response.text
    });

  } catch (error) {
    console.error('Translation error:', error);

    res.status(500).json({
      error: 'Translation failed'
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`MARO server running on port ${PORT}`);
});