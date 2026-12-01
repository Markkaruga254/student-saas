import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type AudienceRole = 'parent' | 'school' | 'driver';

interface WaitlistEntry {
  id: string;
  role: AudienceRole;
  fullName: string;
  email: string;
  phone: string;
  neighborhood: string;
  organizationOrRoute: string;
  language: 'en' | 'sw';
  createdAt: string;
}

const DATA_DIR = path.resolve(__dirname, '.data');
const WAITLIST_FILE = path.join(DATA_DIR, 'waitlist.json');

function ensureStorageFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(WAITLIST_FILE)) {
    fs.writeFileSync(WAITLIST_FILE, '[]', 'utf-8');
  }
}

function readEntries(): WaitlistEntry[] {
  ensureStorageFile();
  try {
    const raw = fs.readFileSync(WAITLIST_FILE, 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WaitlistEntry[]) : [];
  } catch {
    return [];
  }
}

function writeEntries(entries: WaitlistEntry[]): void {
  ensureStorageFile();
  fs.writeFileSync(WAITLIST_FILE, JSON.stringify(entries, null, 2), 'utf-8');
}

function normalizeEmail(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function normalizeText(value: unknown, maxLen = 160): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidRole(role: unknown): role is AudienceRole {
  return role === 'parent' || role === 'school' || role === 'driver';
}

async function createApp(): Promise<express.Express> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/waitlist', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const role = isValidRole(body.role) ? body.role : 'parent';
    const fullName = normalizeText(body.fullName, 120);
    const email = normalizeEmail(body.email);
    const phone = normalizeText(body.phone, 40);
    const neighborhood = normalizeText(body.neighborhood, 120);
    const organizationOrRoute = normalizeText(body.organizationOrRoute, 160);
    const language = body.language === 'sw' ? 'sw' : 'en';

    if (!fullName || fullName.length < 2) {
      res.status(400).json({
        status: 'error',
        field: 'fullName',
        message:
          language === 'sw'
            ? 'Tafadhali weka jina lako kamili.'
            : 'Please enter your full name.',
      });
      return;
    }

    if (!email || !isValidEmail(email)) {
      res.status(400).json({
        status: 'error',
        field: 'email',
        message:
          language === 'sw'
            ? 'Tafadhali weka anwani sahihi ya barua pepe.'
            : 'Please enter a valid email address.',
      });
      return;
    }

    if (!neighborhood || neighborhood.length < 2) {
      res.status(400).json({
        status: 'error',
        field: 'neighborhood',
        message:
          language === 'sw'
            ? 'Tafadhali taja mtaa au eneo lako.'
            : 'Please enter your neighborhood or town.',
      });
      return;
    }

    const entries = readEntries();
    const existing = entries.find((item) => item.email === email);

    if (existing) {
      res.status(200).json({
        status: 'duplicate',
        message:
          language === 'sw'
            ? 'Tayari uko kwenye orodha! Tutawasiliana nawe hivi karibuni.'
            : "You're already on the list! We'll be in touch soon.",
        role: existing.role,
      });
      return;
    }

    const entry: WaitlistEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      role,
      fullName,
      email,
      phone,
      neighborhood,
      organizationOrRoute,
      language,
      createdAt: new Date().toISOString(),
    };

    entries.push(entry);
    writeEntries(entries);

    res.status(201).json({
      status: 'created',
      message:
        language === 'sw'
          ? 'Asante! Umejiunga na orodha. Tutakufahamisha njia zitakapofunguliwa karibu nawe.'
          : "Asante! You're on the list. We'll be in touch when routes open near you.",
      role: entry.role,
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  return app;
}

const PORT = Number(process.env.PORT) || 3000;

createApp()
  .then((app) => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`SchoolRide server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start SchoolRide server:', err);
    process.exit(1);
  });
