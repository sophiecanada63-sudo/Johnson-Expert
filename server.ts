import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;

interface InquiryPayload {
  name?: string;
  email?: string;
  service?: string;
  details?: string;
}

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  service: string;
  details: string;
  submittedAt: string;
}

const recentInquiries: StoredInquiry[] = [];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/inquiries', (req, res) => {
    const body = (req.body ?? {}) as InquiryPayload;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }

    if (!isValidEmail(email) || email.length > 160) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (!service || service.length > 120) {
      res.status(400).json({ error: 'Please select the service you need.' });
      return;
    }

    if (details.length < 10 || details.length > 3000) {
      res.status(400).json({ error: 'Please share a brief description of your project (at least 10 characters).' });
      return;
    }

    const inquiry: StoredInquiry = {
      id: `JR-${Date.now().toString(36).toUpperCase()}`,
      name,
      email,
      service,
      details,
      submittedAt: new Date().toISOString(),
    };

    recentInquiries.unshift(inquiry);
    if (recentInquiries.length > 100) {
      recentInquiries.pop();
    }

    try {
      const dataDir = path.resolve(__dirname, '.data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const logPath = path.join(dataDir, 'inquiries.json');
      let existing: StoredInquiry[] = [];
      if (fs.existsSync(logPath)) {
        const raw = fs.readFileSync(logPath, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed as StoredInquiry[];
        }
      }
      existing.unshift(inquiry);
      fs.writeFileSync(logPath, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');
    } catch {
      // Non-fatal if filesystem is read-only in a container environment
    }

    res.status(201).json({
      ok: true,
      inquiryId: inquiry.id,
      submittedAt: inquiry.submittedAt,
      message: `Thank you, ${name}. Your inquiry has been received and logged for Johnson Rotimi.`,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Johnson Rotimi Digital Agency server running on port ${PORT}`);
  });
}

createServer();
