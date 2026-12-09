import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { WebSocket, WebSocketServer } from 'ws';
import type {
  ActivityEvent,
  AgencySnapshot,
  AgencyStats,
  InquiryVertical,
  ProductionCategory,
  ProductionItem,
  ServiceVertical,
  TalentProfile,
  WsServerMessage,
} from './src/types/agency.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');

// Server-authoritative agency dataset
const nowIso = () => new Date().toISOString();

const talents: TalentProfile[] = [
  {
    id: 'vijay',
    name: 'Vijay',
    role: 'Lead Actor',
    languages: ['Tamil', 'Pan-India'],
    currentProject: 'Thalapathy 69 — Principal Photography',
    availabilityStatus: 'Select Appearances',
    notableWorks: ['Leo', 'Master', 'The Greatest of All Time'],
    activeCampaigns: 4,
    shortlistCount: 38,
    spotlightNote: 'Box-office icon shaping pan-Indian cinema milestones and landmark theatrical releases.',
    updatedAt: nowIso(),
  },
  {
    id: 'samantha',
    name: 'Samantha Ruth Prabhu',
    role: 'Lead Actress',
    languages: ['Tamil', 'Telugu', 'Hindi'],
    currentProject: 'Rakt Brahmand & Luxury Editorial Slate',
    availabilityStatus: 'Available for Brand Deals',
    notableWorks: ['Citadel: Honey Bunny', 'Shaakuntalam', 'The Family Man 2'],
    activeCampaigns: 11,
    shortlistCount: 29,
    spotlightNote: 'Multi-industry leading performer and high-fashion cultural ambassador across India.',
    updatedAt: nowIso(),
  },
  {
    id: 'keerthy-suresh',
    name: 'Keerthy Suresh',
    role: 'Lead Actress',
    languages: ['Tamil', 'Telugu', 'Hindi', 'Malayalam'],
    currentProject: 'Revolver Rita & Hindi Theatrical Debut Slate',
    availabilityStatus: 'Available for Brand Deals',
    notableWorks: ['Mahanati', 'Dasara', 'Raghu Thatha'],
    activeCampaigns: 8,
    shortlistCount: 22,
    spotlightNote: 'National Award-winning actor bridging critical acclaim with mainstream commercial cinema.',
    updatedAt: nowIso(),
  },
  {
    id: 'rashmika-mandanna',
    name: 'Rashmika Mandanna',
    role: 'Lead Actress',
    languages: ['Telugu', 'Hindi', 'Tamil', 'Kannada'],
    currentProject: 'Kuberaa & Pan-India Feature Productions',
    availabilityStatus: 'On Set',
    notableWorks: ['Pushpa 2: The Rule', 'Animal', 'Sita Ramam'],
    activeCampaigns: 14,
    shortlistCount: 34,
    spotlightNote: 'Nationwide box-office draw partnered with leading beauty, tech, and lifestyle houses.',
    updatedAt: nowIso(),
  },
  {
    id: 'lokesh-kanagaraj',
    name: 'Lokesh Kanagaraj',
    role: 'Filmmaker',
    languages: ['Tamil', 'Pan-India'],
    currentProject: 'Coolie — Post-Production & LCU Expansion',
    availabilityStatus: 'On Set',
    notableWorks: ['Vikram', 'Leo', 'Kaithi'],
    activeCampaigns: 3,
    shortlistCount: 27,
    spotlightNote: 'Architect of the Lokesh Cinematic Universe and one of Indian cinema’s most sought-after auteurs.',
    updatedAt: nowIso(),
  },
  {
    id: 'atlee',
    name: 'Atlee',
    role: 'Filmmaker',
    languages: ['Tamil', 'Hindi', 'Pan-India'],
    currentProject: 'Untitled Pan-India Action Spectacle',
    availabilityStatus: 'Pre-Production',
    notableWorks: ['Jawan', 'Bigil', 'Mersal'],
    activeCampaigns: 5,
    shortlistCount: 24,
    spotlightNote: 'Record-shattering commercial director delivering global theatrical spectacles.',
    updatedAt: nowIso(),
  },
  {
    id: 'pooja-hegde',
    name: 'Pooja Hegde',
    role: 'Lead Actress',
    languages: ['Telugu', 'Tamil', 'Hindi'],
    currentProject: 'Retro & Luxury Brand Partnerships',
    availabilityStatus: 'Available for Brand Deals',
    notableWorks: ['Ala Vaikunthapurramuloo', 'Beast', 'Deva'],
    activeCampaigns: 9,
    shortlistCount: 19,
    spotlightNote: 'High-impact screen presence with strong metropolitan and pan-Indian brand affinity.',
    updatedAt: nowIso(),
  },
  {
    id: 'kalyani-priyadarshan',
    name: 'Kalyani Priyadarshan',
    role: 'Lead Actress',
    languages: ['Malayalam', 'Tamil', 'Telugu'],
    currentProject: 'Genie & Regional Prestige Features',
    availabilityStatus: 'Available for Brand Deals',
    notableWorks: ['Hridayam', 'Thallumaala', 'Maanaadu'],
    activeCampaigns: 6,
    shortlistCount: 17,
    spotlightNote: 'Contemporary youth favourite known for versatile performances and editorial style.',
    updatedAt: nowIso(),
  },
  {
    id: 'kathir',
    name: 'Kathir',
    role: 'Lead Actor',
    languages: ['Tamil', 'Malayalam'],
    currentProject: 'Suzhal Season 2 & Independent Drama Slate',
    availabilityStatus: 'On Set',
    notableWorks: ['Pariyerum Perumal', 'Suzhal: The Vortex', 'Bigil'],
    activeCampaigns: 3,
    shortlistCount: 14,
    spotlightNote: 'Critically celebrated actor recognized for nuanced storytelling across cinema and OTT.',
    updatedAt: nowIso(),
  },
  {
    id: 'priyanka-mohan',
    name: 'Priyanka Mohan',
    role: 'Lead Actress',
    languages: ['Tamil', 'Telugu'],
    currentProject: 'OG & Youth Lifestyle Campaigns',
    availabilityStatus: 'Available for Brand Deals',
    notableWorks: ['Doctor', 'Don', 'Saripodhaa Sanivaaram'],
    activeCampaigns: 7,
    shortlistCount: 18,
    spotlightNote: 'Breakout commercial star with consistent box-office resonance across South India.',
    updatedAt: nowIso(),
  },
  {
    id: 'arjun-das',
    name: 'Arjun Das',
    role: 'Lead Actor',
    languages: ['Tamil', 'Telugu', 'Malayalam'],
    currentProject: 'Good Bad Ugly & Voice-Led Brand Narratives',
    availabilityStatus: 'Pre-Production',
    notableWorks: ['Kaithi', 'Master', 'Por'],
    activeCampaigns: 4,
    shortlistCount: 16,
    spotlightNote: 'Unmistakable baritone and intense screen presence prized by filmmakers and premium brands.',
    updatedAt: nowIso(),
  },
  {
    id: 'malavika-mohanan',
    name: 'Malavika Mohanan',
    role: 'Lead Actress',
    languages: ['Tamil', 'Hindi', 'Malayalam', 'Telugu'],
    currentProject: 'The Raja Saab & Couture Editorial Features',
    availabilityStatus: 'Available for Brand Deals',
    notableWorks: ['Thangalaan', 'Master', 'Yudhra'],
    activeCampaigns: 8,
    shortlistCount: 15,
    spotlightNote: 'Striking editorial presence blending dramatic cinema roles with luxury fashion campaigns.',
    updatedAt: nowIso(),
  },
];

const productions: ProductionItem[] = [
  {
    id: 'prod-revolver-rita',
    title: 'Revolver Rita',
    category: 'Film Production',
    year: '2025',
    talentLead: 'Keerthy Suresh',
    partner: 'Passion Studios & The Route',
    status: 'Upcoming',
    summary: 'Dark action-comedy feature co-produced under The Route banner with theatrical release across South India.',
    reachMetric: '1,400+ Screens Planned',
    updatedAt: nowIso(),
  },
  {
    id: 'prod-kushi-gala',
    title: 'The Route Cinema & Culture Summit',
    category: 'Live Event',
    year: '2025',
    talentLead: 'Ensemble Roster',
    partner: 'Chennai Trade & Cultural Arena',
    status: 'Upcoming',
    summary: 'Flagship invitation-only red carpet gala uniting directors, streaming heads, and luxury brand partners.',
    reachMetric: '12,000 Live Attendees',
    updatedAt: nowIso(),
  },
  {
    id: 'prod-audio-launch',
    title: 'Pan-India Audio Launch & Fan Spectacle',
    category: 'Live Event',
    year: '2024',
    talentLead: 'Vijay & Lokesh Kanagaraj',
    partner: 'Stadium Broadcast Network',
    status: 'Released',
    summary: 'Large-scale arena production featuring live orchestral sets, choreographed stagecraft, and multi-platform broadcast.',
    reachMetric: '18.4M Broadcast Reach',
    updatedAt: nowIso(),
  },
  {
    id: 'prod-mv-katchi',
    title: 'Katchi Sera — Visual Single',
    category: 'Music Video',
    year: '2024',
    talentLead: 'Independent Music Collective',
    partner: 'Think Indie & The Route Originals',
    status: 'Released',
    summary: 'High-concept independent music video combining stylized choreography, tactile set design, and viral cultural rollout.',
    reachMetric: '215M+ Digital Views',
    updatedAt: nowIso(),
  },
  {
    id: 'prod-mv-aasa-kooda',
    title: 'Aasa Kooda — Anthem Cut',
    category: 'Music Video',
    year: '2024',
    talentLead: 'Preity Mukhundhan & Indie Ensemble',
    partner: 'The Route Music Wing',
    status: 'Released',
    summary: 'End-to-end creative direction, talent casting, visual production, and chart-topping digital premiere strategy.',
    reachMetric: '260M+ Streams & Views',
    updatedAt: nowIso(),
  },
  {
    id: 'prod-brand-couture',
    title: 'Heritage Gold & Couture Film Series',
    category: 'Brand Collaboration',
    year: '2025',
    talentLead: 'Samantha Ruth Prabhu',
    partner: 'National Fine Jewellery House',
    status: 'Live Campaign',
    summary: 'Integrated festive commercial film, print editorial, and pan-India retail launch across 90 flagship stores.',
    reachMetric: '42M Campaign Impressions',
    updatedAt: nowIso(),
  },
  {
    id: 'prod-brand-mobility',
    title: 'Next-Gen Mobility Launch Film',
    category: 'Brand Collaboration',
    year: '2025',
    talentLead: 'Rashmika Mandanna',
    partner: 'Electric Mobility Group',
    status: 'Live Campaign',
    summary: 'Multi-lingual television and digital launch campaign pairing celebrity storytelling with nationwide experiential roadshows.',
    reachMetric: '31M Verified Video Views',
    updatedAt: nowIso(),
  },
  {
    id: 'prod-feature-slate',
    title: 'Untitled Action Thriller Co-Production',
    category: 'Film Production',
    year: '2026',
    talentLead: 'Arjun Das & Kathir',
    partner: 'The Route Studios',
    status: 'In Production',
    summary: 'Gritty neo-noir theatrical feature currently filming on location across Chennai and Kochi.',
    reachMetric: 'Principal Shoot Underway',
    updatedAt: nowIso(),
  },
];

const services: ServiceVertical[] = [
  {
    id: 'srv-talent',
    index: '01',
    title: 'Talent Management',
    sectionAnchor: '#talent',
    headline: 'Strategic 360-degree career architecture for cinema icons and emerging stars.',
    description:
      'From script curation and commercial packaging to reputation strategy and long-term IP building, our seasoned managers guide artists across every phase of their career.',
    deliverables: ['Career & Script Strategy', 'PR & Cultural Positioning', 'Contract & Rights Advisory'],
    activeCount: talents.length,
  },
  {
    id: 'srv-production',
    index: '02',
    title: 'Film Production',
    sectionAnchor: '#production',
    headline: 'Theatrical features and originals developed with auteur filmmakers.',
    description:
      'We develop, package, and co-produce high-impact cinema and premium streaming originals built for both box-office scale and lasting cultural resonance.',
    deliverables: ['Development & Packaging', 'Co-Production & Financing', 'Theatrical & OTT Strategy'],
    activeCount: productions.filter((p) => p.category === 'Film Production').length,
  },
  {
    id: 'srv-events',
    index: '03',
    title: 'Live Events & Launches',
    sectionAnchor: '#events',
    headline: 'Landmark audio launches, premieres, and cultural spectacles.',
    description:
      'We conceptualize and execute marquee entertainment events—red carpet premieres, stadium audio launches, and curated celebrity appearances—with precision production.',
    deliverables: ['Arena Audio Launches', 'Red Carpet Premieres', 'VIP Talent Appearances'],
    activeCount: productions.filter((p) => p.category === 'Live Event').length,
  },
  {
    id: 'srv-music',
    index: '04',
    title: 'Music Videos',
    sectionAnchor: '#music-videos',
    headline: 'Chart-defining independent visual singles and label collaborations.',
    description:
      'Pairing fresh musical voices with cinematic directors and stylized visual storytelling that dominates streaming charts and youth culture.',
    deliverables: ['Creative Direction', 'Casting & Choreography', 'Release & Chart Campaigns'],
    activeCount: productions.filter((p) => p.category === 'Music Video').length,
  },
  {
    id: 'srv-brands',
    index: '05',
    title: 'Brand Collaborations',
    sectionAnchor: '#brand-collaborations',
    headline: 'High-affinity celebrity endorsements and integrated commercial campaigns.',
    description:
      'We match iconic brands with authentic cultural voices—managing endorsement structuring, commercial film shoots, and multi-market campaign launches.',
    deliverables: ['Celebrity Endorsements', 'Commercial Film Shoots', 'Digital & Retail Rollouts'],
    activeCount: productions.filter((p) => p.category === 'Brand Collaboration').length,
  },
];

let inquiriesToday = 14;
const storedInquiries: Array<{
  referenceId: string;
  name: string;
  email: string;
  organization: string;
  vertical: InquiryVertical;
  talentId?: string;
  message: string;
  receivedAt: string;
}> = [];

const newsletterSubscribers = new Set<string>();

const recentActivity: ActivityEvent[] = [
  {
    id: 'act-init-1',
    type: 'release',
    label: 'Brand Collaboration Live',
    detail: 'Heritage Gold & Couture Film Series featuring Samantha Ruth Prabhu',
    timestamp: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
  },
  {
    id: 'act-init-2',
    type: 'shortlist',
    label: 'Endorsement Inquiry Logged',
    detail: 'Brand partnership brief received for Rashmika Mandanna',
    timestamp: new Date(Date.now() - 1000 * 60 * 37).toISOString(),
  },
  {
    id: 'act-init-3',
    type: 'release',
    label: 'Production Milestone',
    detail: 'Revolver Rita theatrical slate updated by The Route Studios',
    timestamp: new Date(Date.now() - 1000 * 60 * 82).toISOString(),
  },
];

function computeStats(): AgencyStats {
  return {
    representedArtists: talents.length,
    activeProductions: productions.length,
    brandCampaigns: talents.reduce((sum, t) => sum + t.activeCampaigns, 0),
    liveInquiriesToday: inquiriesToday,
  };
}

function getSnapshot(): AgencySnapshot {
  return {
    talents,
    productions,
    services,
    stats: computeStats(),
    recentActivity: recentActivity.slice(0, 8),
    serverTime: nowIso(),
  };
}

function pushActivity(event: ActivityEvent) {
  recentActivity.unshift(event);
  if (recentActivity.length > 25) {
    recentActivity.length = 25;
  }
}

// Per-IP sliding window rate limiter for write routes
const writeHits = new Map<string, number[]>();
function isRateLimited(ip: string, limit = 25, windowMs = 60_000): boolean {
  const now = Date.now();
  const hits = (writeHits.get(ip) ?? []).filter((ts) => now - ts < windowMs);
  if (hits.length >= limit) {
    writeHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  writeHits.set(ip, hits);
  return false;
}

const ALLOWED_VERTICALS = new Set<InquiryVertical>([
  'Talent Management',
  'Film Production',
  'Events',
  'Music Videos',
  'Brand Collaborations',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function bootstrap() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  function broadcast(message: WsServerMessage) {
    const serialized = JSON.stringify(message);
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(serialized);
      }
    }
  }

  wss.on('connection', (ws) => {
    const initMsg: WsServerMessage = {
      type: 'snapshot:init',
      payload: getSnapshot(),
    };
    ws.send(JSON.stringify(initMsg));

    ws.on('message', (raw) => {
      try {
        const text = typeof raw === 'string' ? raw : raw.toString('utf8');
        if (text.length > 2048) return;
        const parsed = JSON.parse(text) as { type?: string };
        if (parsed.type === 'ping') {
          ws.send(JSON.stringify({ type: 'pong', serverTime: nowIso() }));
        } else if (parsed.type === 'sync') {
          ws.send(JSON.stringify({ type: 'snapshot:init', payload: getSnapshot() }));
        }
      } catch {
        // Ignore malformed client frames
      }
    });
  });

  server.on('upgrade', (request, socket, head) => {
    const reqUrl = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    if (reqUrl.pathname === '/ws') {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    } else if (IS_PROD) {
      socket.destroy();
    }
  });

  // REST API routes (no-store for real-time freshness)
  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  app.get('/api/agency', (_req: Request, res: Response) => {
    res.json(getSnapshot());
  });

  app.get('/api/talents', (req: Request, res: Response) => {
    const roleFilter = typeof req.query.role === 'string' ? req.query.role.trim() : '';
    const queryFilter = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

    const filtered = talents.filter((t) => {
      if (roleFilter && roleFilter !== 'All' && t.role !== roleFilter) return false;
      if (queryFilter) {
        const haystack = `${t.name} ${t.role} ${t.currentProject} ${t.languages.join(' ')} ${t.notableWorks.join(' ')}`.toLowerCase();
        if (!haystack.includes(queryFilter)) return false;
      }
      return true;
    });

    res.json({ talents: filtered, total: filtered.length, serverTime: nowIso() });
  });

  app.get('/api/productions', (req: Request, res: Response) => {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const filtered =
      category && category !== 'All'
        ? productions.filter((p) => p.category === (category as ProductionCategory))
        : productions;

    res.json({ productions: filtered, total: filtered.length, serverTime: nowIso() });
  });

  app.post('/api/talents/:id/interest', (req: Request, res: Response) => {
    const clientIp = req.ip ?? 'unknown';
    if (isRateLimited(clientIp, 20, 60_000)) {
      res.status(429).json({ error: 'Too many requests. Please try again in a moment.' });
      return;
    }

    const talentId = String(req.params.id ?? '').trim();
    const talent = talents.find((t) => t.id === talentId);
    if (!talent) {
      res.status(404).json({ error: 'Talent profile not found.' });
      return;
    }

    talent.shortlistCount += 1;
    talent.updatedAt = nowIso();
    inquiriesToday += 1;

    const activity: ActivityEvent = {
      id: `act-${crypto.randomUUID().slice(0, 8)}`,
      type: 'shortlist',
      label: 'Talent Shortlisted',
      detail: `New booking & brand interest recorded for ${talent.name}`,
      timestamp: talent.updatedAt,
    };
    pushActivity(activity);

    const stats = computeStats();
    broadcast({
      type: 'talent:updated',
      payload: { talent, stats, activity },
    });

    res.json({ talent, stats, activity });
  });

  app.post('/api/inquiries', (req: Request, res: Response) => {
    const clientIp = req.ip ?? 'unknown';
    if (isRateLimited(clientIp, 12, 60_000)) {
      res.status(429).json({ error: 'Too many submissions. Please wait a moment before trying again.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
    const vertical = typeof body.vertical === 'string' ? (body.vertical.trim() as InquiryVertical) : null;
    const talentId = typeof body.talentId === 'string' ? body.talentId.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ error: 'Please provide your full name (2–100 characters).' });
      return;
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid work email address.' });
      return;
    }
    if (organization.length < 2 || organization.length > 120) {
      res.status(400).json({ error: 'Please provide your production house, brand, or agency name.' });
      return;
    }
    if (!vertical || !ALLOWED_VERTICALS.has(vertical)) {
      res.status(400).json({ error: 'Please select a valid agency vertical.' });
      return;
    }
    if (message.length < 10 || message.length > 1500) {
      res.status(400).json({ error: 'Please include brief details about your project (10–1500 characters).' });
      return;
    }

    const matchedTalent = talentId ? talents.find((t) => t.id === talentId) : undefined;
    if (talentId && !matchedTalent) {
      res.status(400).json({ error: 'Selected talent profile could not be verified.' });
      return;
    }

    const receivedAt = nowIso();
    const referenceId = `RT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    storedInquiries.unshift({
      referenceId,
      name,
      email,
      organization,
      vertical,
      talentId: matchedTalent?.id,
      message,
      receivedAt,
    });
    if (storedInquiries.length > 200) {
      storedInquiries.length = 200;
    }

    inquiriesToday += 1;
    if (matchedTalent) {
      matchedTalent.shortlistCount += 1;
      matchedTalent.updatedAt = receivedAt;
    }

    // Broadcast strictly anonymized activity (never leaking PII such as email or private message)
    const activity: ActivityEvent = {
      id: `act-${crypto.randomUUID().slice(0, 8)}`,
      type: 'inquiry',
      label: `${vertical} Brief Received`,
      detail: matchedTalent
        ? `New representation brief logged for ${matchedTalent.name}`
        : `New partner inquiry logged under ${vertical}`,
      timestamp: receivedAt,
    };
    pushActivity(activity);

    const stats = computeStats();
    if (matchedTalent) {
      broadcast({
        type: 'talent:updated',
        payload: { talent: matchedTalent, stats, activity },
      });
    } else {
      broadcast({
        type: 'inquiry:activity',
        payload: { stats, activity },
      });
    }

    res.status(201).json({
      referenceId,
      vertical,
      talentName: matchedTalent?.name,
      receivedAt,
    });
  });

  app.post('/api/newsletter', (req: Request, res: Response) => {
    const clientIp = req.ip ?? 'unknown';
    if (isRateLimited(clientIp, 15, 60_000)) {
      res.status(429).json({ error: 'Too many requests. Please try again in a moment.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!EMAIL_RE.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const alreadySubscribed = newsletterSubscribers.has(email);
    newsletterSubscribers.add(email);

    res.status(alreadySubscribed ? 200 : 201).json({
      email,
      subscribed: true,
      alreadySubscribed,
    });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '1h',
        setHeaders(res, filePath) {
          if (filePath.includes(`${path.sep}assets${path.sep}`) && /-[a-zA-Z0-9_-]{8,}\./.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`The Route server listening on http://localhost:${PORT} (0.0.0.0:${PORT})`);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
