import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Dedicated SEO and Agentic Crawling Routes (Direct MIME types)
  app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.sendFile(path.join(process.cwd(), 'public', 'robots.txt'), (err) => {
      if (err) res.sendFile(path.join(process.cwd(), 'robots.txt'));
    });
  });

  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml');
    res.sendFile(path.join(process.cwd(), 'public', 'sitemap.xml'), (err) => {
      if (err) res.sendFile(path.join(process.cwd(), 'sitemap.xml'));
    });
  });

  app.get('/llms.txt', (req, res) => {
    res.type('text/plain; charset=utf-8');
    res.sendFile(path.join(process.cwd(), 'public', 'llms.txt'), (err) => {
      if (err) res.sendFile(path.join(process.cwd(), 'llms.txt'));
    });
  });

  // Server-side Gemini API proxy route
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          reply: "I am currently running in demo mode. Please reach out directly or schedule a call via our calendar link to discuss your tailored outreach strategy!"
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are the Lead Sales Consultant for 'Business Lead Generation Service' (founded by Rohit Kumar).
      
      Our HERO offering is LinkedIn DM Outreach. We focus on high-quality 1:1 personalized conversations with decision-makers.
      
      Core Services:
      1. Cold Email Solutions:
         - Plan A: Bulk Reach-outs (5,000 Contacts/Mo, $400/mo). Deliverability guards, A/B testing.
         - Plan B: Agentic AI Precision (Hyper-personalized, n8n workflows, extreme ICP targeting).
      2. LinkedIn Solutions:
         - Option A: LinkedIn BYOM (Bring your Own Messaging) - "Sale Nav Killer", Your Message + Our Infra = Savings.
         - Option B: LinkedIn Outreach Managed - For people who haven't closed business from LinkedIn yet.
      
      Philosophy:
      - Median 470% ROI in 6 months, up to 700% for some clients.
      - 84% visibility achieved.
      - Encourage booking a call via our calendar: https://calendar.app.google/ELJnvoQX91FPTkPe7`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nUser Question: ${message}` }] }
        ]
      });

      const replyText = response.text || "I'd be glad to help you discuss our lead generation plans. Feel free to book a call with our team!";
      return res.json({ reply: replyText });
    } catch (error) {
      console.error('Gemini server error:', error);
      return res.json({
        reply: "Thanks for reaching out! Our team is available to discuss custom outreach plans. Please schedule a strategy session via our calendar link."
      });
    }
  });

  // Vite middleware in development vs Static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // In Express v5, use '*all' to match all routes
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
