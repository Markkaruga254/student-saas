import 'dotenv/config';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type AudienceRole = 'parent' | 'school' | 'driver';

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

function getSupabaseConfig(): { url: string; secretKey: string } | null {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/$/, '');
  const secretKey = process.env.SUPABASE_SECRET_KEY?.trim();

  if (!url || !secretKey) return null;
  return { url, secretKey };
}

function supabaseHeaders(secretKey: string): Record<string, string> {
  return {
    apikey: secretKey,
    Authorization: `Bearer ${secretKey}`,
    'Content-Type': 'application/json',
  };
}

async function createApp(): Promise<express.Express> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/waitlist', async (req: Request, res: Response) => {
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
        message: language === 'sw' ? 'Tafadhali weka jina lako kamili.' : 'Please enter your full name.',
      });
      return;
    }

    if (!email || !isValidEmail(email)) {
      res.status(400).json({
        status: 'error',
        field: 'email',
        message: language === 'sw'
          ? 'Tafadhali weka anwani sahihi ya barua pepe.'
          : 'Please enter a valid email address.',
      });
      return;
    }

    if (!neighborhood || neighborhood.length < 2) {
      res.status(400).json({
        status: 'error',
        field: 'neighborhood',
        message: language === 'sw'
          ? 'Tafadhali taja mtaa au eneo lako.'
          : 'Please enter your neighborhood or town.',
      });
      return;
    }

    const config = getSupabaseConfig();
    if (!config) {
      console.error('Waitlist storage is unavailable: Supabase server credentials are missing.');
      res.status(503).json({
        status: 'error',
        message: language === 'sw'
          ? 'Usajili haupatikani kwa sasa. Tafadhali jaribu tena baadaye.'
          : 'Signups are temporarily unavailable. Please try again later.',
      });
      return;
    }

    const headers = supabaseHeaders(config.secretKey);
    const duplicateUrl = new URL(`${config.url}/rest/v1/waitlist_signups`);
    duplicateUrl.searchParams.set('select', 'role');
    duplicateUrl.searchParams.set('email', `eq.${email}`);
    duplicateUrl.searchParams.set('limit', '1');

    try {
      const duplicateResponse = await fetch(duplicateUrl, { headers });
      if (!duplicateResponse.ok) {
        console.error('Supabase duplicate check failed:', duplicateResponse.status);
        res.status(502).json({
          status: 'error',
          message: language === 'sw'
            ? 'Imeshindikana kuhifadhi usajili wako. Tafadhali jaribu tena.'
            : 'We could not save your signup. Please try again.',
        });
        return;
      }

      const existing = (await duplicateResponse.json()) as Array<{ role: AudienceRole }>;
      if (existing.length > 0) {
        res.status(200).json({
          status: 'duplicate',
          message: language === 'sw'
            ? 'Tayari uko kwenye orodha! Tutawasiliana nawe hivi karibuni.'
            : "You're already on the list! We'll be in touch soon.",
          role: existing[0].role,
        });
        return;
      }

      const insertResponse = await fetch(`${config.url}/rest/v1/waitlist_signups`, {
        method: 'POST',
        headers: {
          ...headers,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          role,
          full_name: fullName,
          email,
          phone: phone || null,
          neighborhood,
          organization_or_route: organizationOrRoute,
          language,
        }),
      });

      if (!insertResponse.ok) {
        const errorBody = await insertResponse.json().catch(() => ({})) as {
          code?: string;
          message?: string;
        };

        if (errorBody.code === '23505') {
          res.status(200).json({
            status: 'duplicate',
            message: language === 'sw'
              ? 'Tayari uko kwenye orodha! Tutawasiliana nawe hivi karibuni.'
              : "You're already on the list! We'll be in touch soon.",
            role,
          });
          return;
        }

        console.error('Supabase waitlist insert failed:', insertResponse.status, errorBody.code);
        res.status(502).json({
          status: 'error',
          message: language === 'sw'
            ? 'Imeshindikana kuhifadhi usajili wako. Tafadhali jaribu tena.'
            : 'We could not save your signup. Please try again.',
        });
        return;
      }

      res.status(201).json({
        status: 'created',
        message: language === 'sw'
          ? 'Asante! Umejiunga na orodha. Tutakufahamisha njia zitakapofunguliwa karibu nawe.'
          : "Asante! You're on the list. We'll be in touch when routes open near you.",
        role,
      });
    } catch (error) {
      console.error('Supabase waitlist request failed:', error);
      res.status(502).json({
        status: 'error',
        message: language === 'sw'
          ? 'Imeshindikana kuhifadhi usajili wako. Tafadhali jaribu tena.'
          : 'We could not save your signup. Please try again.',
      });
    }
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
      console.log(`SchoolRide server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start SchoolRide server:', err);
    process.exit(1);
  });
