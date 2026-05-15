import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 8765;

const HF_API_KEY = process.env.HF_API_KEY || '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';

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '10mb' }));

app.get('/health', async (req, res) => {
  try {
    const response = await fetch('https://huggingface.co/spaces/o-cL-n/GuandanBotAPI/health', {
      headers: { 'Authorization': `Bearer ${HF_API_KEY}` }
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.json({ error: error.message });
  }
});

app.post('/decision', async (req, res) => {
  try {
    const response = await fetch('https://huggingface.co/spaces/o-cL-n/GuandanBotAPI/decision', {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy running on port ${PORT}`);
});

export default app;