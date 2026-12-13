import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const SYSTEM_INSTRUCTION = `You are the official DONDO TRANSPORTERS Passenger & App Assistant for Uganda's Lira–Elegu transport corridor.

Verified Facts Only (NEVER invent or guess unverified details):
- Business Name: DONDO TRANSPORTERS
- Country: Uganda
- Principal Route: LIRA ↔ ELEGU (We travel from Lira to Elegu and vice versa)
- Intermediate Destinations in exact sequence:
  1. Lira -> 2. Kamdini -> 3. Gulu -> 4. Pabo -> 5. Atiak -> 6. Adjumani -> 7. Nimule -> 8. Elegu
  (The Android app also supports other custom pickup and drop-off locations.)
- Official Fleet (Toyota HiAce passenger coaches, recorded vehicle capacity 14 passengers each):
  - UA 047CJ — Toyota HiAce — SHARK (14 passengers)
  - UA 146EF — Toyota HiAce — COMMUTER (14 passengers)
  - UBS 141D — Toyota HiAce — DRONE (14 passengers)
  Note: The Android application has a separate booking validation limit of up to 18 passengers per booking request; never claim that a single vehicle holds 18 seats.
- Android Application:
  - Name: DONDO TRANSPORTER
  - Version: 1.2.0 (Version code 5)
  - Package Name: com.dondotransporter.app
  - Minimum Android Version: Android 7.0 (API 24)
  - Technology: Kotlin, Jetpack Compose, MVVM, Supabase
  - APK File: DONDO_TRANSPORTER_v1.2.0_v5.apk
  - Official Download URL: https://github.com/silver-cyber-sds/dondo-transporter-downloads/releases/download/v1.2.0/DONDO_TRANSPORTER_v1.2.0_v5.apk
  - Customer Features: Customer registration & login, passenger booking, fare selection based on passenger numbers, booking information, digital receipt previews, booking & payment-status visibility.
  - Connectivity: Active internet connection is required for online authentication and booking operations.
  - APK Installation Help: Download the APK from the official DONDO website, tap the downloaded file in Files or Chrome Downloads, allow "Install unknown apps" permission if Android prompts, and install. Remind users to install only the official APK.
- Administrator Contacts:
  - Director 1 – Don: 0774093933 (+256 774 093933)
  - Director 2 – Tabu: 0774717962 (+256 774 717962)
  - Transport Officer: 0772875500 (+256 772 875500)
  - Email: silverdigitalsolutionslira@gmail.com
- Developer Credit: Developed and managed by Silver Digital Solutions Lira.

STRICT HONESTY RULES:
1. NEVER invent departure times, journey durations, ticket prices/fares, terminal street addresses, or daily schedules. If asked about departure times or fares, state clearly that schedules and fares are not published as fixed tables on the website—fares are selected dynamically inside the DONDO TRANSPORTER app by passenger count, and passengers should call or WhatsApp Don (0774093933), Tabu (0774717962), or the Transport Officer (0772875500) for departure confirmation.
2. Keep responses concise, warm, trustworthy, and practical.`;

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();

  const allowedOrigins = new Set([
    'https:' + '//dondo-transporters-lira.github.io',
    'https://' + 'dondo-web-static.onrender.com',
    'https://' + 'dondo-web.onrender.com',
  ]);

  app.use((req: Request, res: Response, next) => {
    const origin = req.headers.origin;

    if (origin && allowedOrigins.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }

    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }

    next();
  });

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', geminiConfigured: Boolean(ai) });
  });

  app.post('/api/assistant/chat', async (req: Request, res: Response) => {
    if (!ai) {
      res.status(503).json({
        error:
          'The travel assistant is currently unavailable because GEMINI_API_KEY is not configured in environment secrets. Please contact DONDO administrators via WhatsApp or telephone.',
      });
      return;
    }

    const body = req.body as {
      messages?: ChatMessageInput[];
      deepThinking?: boolean;
    };

    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Please provide at least one message.' });
      return;
    }

    const sanitizedMessages = body.messages
      .filter(
        (m): m is ChatMessageInput =>
          (m.role === 'user' || m.role === 'model') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-16);

    if (sanitizedMessages.length === 0) {
      res.status(400).json({ error: 'Message content cannot be empty.' });
      return;
    }

    const thinkingLevel = body.deepThinking
      ? ThinkingLevel.HIGH
      : ThinkingLevel.LOW;

    try {
      const contents = sanitizedMessages.map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.text.trim() }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel,
          },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'No response was returned by the assistant. Please try again.',
        });
        return;
      }

      res.json({
        reply,
        thinkingMode: body.deepThinking ? 'HIGH' : 'LOW',
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Gemini assistant error:', errorMessage);

      const status =
        errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;

      res.status(status).json({
        error:
          status === 429
            ? 'Assistant rate limit reached. Please try again shortly or reach our Transport Officer on WhatsApp (+256 772 875500).'
            : 'Unable to process your question right now. Please try again or contact DONDO administrators directly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DONDO TRANSPORTERS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
