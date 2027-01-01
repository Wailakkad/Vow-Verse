import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express, { NextFunction, Request, Response } from 'express';
import { getDesignById, getPackageById } from './src/config/studio.ts';
import {
  adminLoginSchema,
  AdminOrdersResponse,
  ORDER_STATUSES,
  orderRequestSchema,
  OrderStatus,
  OrderSuccessResponse,
  PublicStudioConfig,
  updateOrderStatusSchema,
} from './src/config/validation.ts';
import {
  AuthedRequest,
  clearSessionCookie,
  createSessionToken,
  isAdminAuthConfigured,
  requireAdminAuth,
  setSessionCookie,
  verifyAdminCredentials,
  verifyMutationOrigin,
} from './server/auth.ts';
import {
  createSheetOrder,
  listSheetOrders,
  SheetServiceError,
  updateSheetOrderStatus,
} from './server/sheets.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Sliding-window in-memory rate limit: max 5 order requests per 15 minutes per IP
const ORDER_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const ORDER_LIMIT_MAX_REQUESTS = 5;
const orderBuckets = new Map<string, number[]>();

// Sliding-window failed admin login limiter: max 5 failed attempts per 15 minutes per IP
const LOGIN_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_LIMIT_MAX_FAILURES = 5;
const failedLoginBuckets = new Map<string, number[]>();

function checkSlidingLimit(
  buckets: Map<string, number[]>,
  ipKey: string,
  windowMs: number,
  maxAllowed: number,
  recordHit: boolean,
): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;
  const recent = (buckets.get(ipKey) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= maxAllowed) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(ipKey, recent);
    return { limited: true, retryAfterSec };
  }

  if (recordHit) {
    recent.push(now);
    buckets.set(ipKey, recent);
  }
  return { limited: false, retryAfterSec: 0 };
}

function recordFailedLogin(ipKey: string): void {
  const now = Date.now();
  const cutoff = now - LOGIN_LIMIT_WINDOW_MS;
  const recent = (failedLoginBuckets.get(ipKey) ?? []).filter((ts) => ts > cutoff);
  recent.push(now);
  failedLoginBuckets.set(ipKey, recent);
}

// Periodically prune expired rate-limit buckets to avoid unbounded memory growth
setInterval(() => {
  const now = Date.now();
  for (const [buckets, windowMs] of [
    [orderBuckets, ORDER_LIMIT_WINDOW_MS],
    [failedLoginBuckets, LOGIN_LIMIT_WINDOW_MS],
  ] as const) {
    const cutoff = now - windowMs;
    for (const [key, timestamps] of buckets.entries()) {
      const active = timestamps.filter((ts) => ts > cutoff);
      if (active.length === 0) {
        buckets.delete(key);
      } else {
        buckets.set(key, active);
      }
    }
  }
}, 5 * 60 * 1000).unref();

function sanitizeWhatsAppNumber(raw: string | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return null;
  if (/^0+$/.test(digits)) return null;
  return digits;
}

function sanitizeHttpsUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (parsed.hostname.includes('example.com')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function buildWhatsAppMessage(params: {
  requestNumber: string;
  name: string;
  packageName: string;
  packagePrice: string;
  designName: string;
  weddingDate: string;
  message?: string;
}): string {
  const lines = [
    `Hello Vow & Verse, I just sent request ${params.requestNumber}.`,
    `Name: ${params.name}`,
    `Design: ${params.designName}`,
    `Package: ${params.packageName} (${params.packagePrice})`,
    `Wedding date: ${params.weddingDate}`,
  ];
  if (params.message) {
    lines.push(`Notes: ${params.message}`);
  }
  return lines.join('\n');
}

/** Neutralizes spreadsheet formula injection (=, +, -, @, tab, CR) and quotes RFC 4180 CSV cells. */
function escapeCsvCell(raw: string): string {
  const normalized = String(raw ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const needsFormulaGuard = /^[=+\-@\t\r]/.test(normalized);
  const safe = needsFormulaGuard ? `'${normalized}` : normalized;
  return `"${safe.replace(/"/g, '""')}"`;
}

function buildOrdersCsv(
  orders: Array<{
    id: string;
    status: string;
    createdAt: string;
    name: string;
    whatsapp: string;
    email: string;
    weddingDate: string;
    packageName: string;
    designName: string;
    message: string;
  }>,
): string {
  const headers = [
    'Request ID',
    'Status',
    'Created At',
    'Name',
    'WhatsApp',
    'Email',
    'Wedding Date',
    'Package',
    'Design',
    'Message',
  ];
  const rows = orders.map((order) =>
    [
      order.id,
      order.status,
      order.createdAt,
      order.name,
      order.whatsapp,
      order.email,
      order.weddingDate,
      order.packageName,
      order.designName,
      order.message,
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
}

function computeStatusTotals(orders: Array<{ status: OrderStatus }>): Record<OrderStatus, number> {
  const totals = Object.fromEntries(ORDER_STATUSES.map((status) => [status, 0])) as Record<
    OrderStatus,
    number
  >;
  for (const order of orders) {
    totals[order.status] = (totals[order.status] ?? 0) + 1;
  }
  return totals;
}

function noIndexMiddleware(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'no-store');
  next();
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Ensure admin pages & admin APIs are never indexed or cached
  app.use('/admin', noIndexMiddleware);
  app.use('/api/admin', noIndexMiddleware);

  app.get('/api/config', (_req: Request, res: Response<PublicStudioConfig>) => {
    const waNumber = sanitizeWhatsAppNumber(process.env.WHATSAPP_NUMBER);
    const instagramUrl = sanitizeHttpsUrl(process.env.INSTAGRAM_URL);

    res.json({
      whatsappConfigured: waNumber !== null,
      instagramUrl,
    });
  });

  // Public order creation endpoint backed by Google Sheets (no auto-retry on create)
  app.post('/api/orders', async (req: Request, res: Response) => {
    const ipKey = req.ip || req.socket.remoteAddress || 'unknown';

    const parsed = orderRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    // Reject honeypot-filled submissions without calling Google Sheets
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      res.status(400).json({
        ok: false,
        error: 'We could not accept this request. Please refresh and try again.',
      });
      return;
    }

    // Enforce per-design package availability (e.g. Olive Seal / Golden Thread = Save the date only)
    const requestedDesign = getDesignById(parsed.data.designId);
    const requestedPkg = getPackageById(parsed.data.packageId);
    if (!requestedDesign.availablePackages.includes(parsed.data.packageId)) {
      res.status(400).json({
        ok: false,
        error: `${requestedDesign.name} is not available with the ${requestedPkg.name} package.`,
        fieldErrors: {
          packageId: `Please select ${requestedDesign.availablePackages.join(' or ')} for this design.`,
        },
      });
      return;
    }

    const rateCheck = checkSlidingLimit(
      orderBuckets,
      ipKey,
      ORDER_LIMIT_WINDOW_MS,
      ORDER_LIMIT_MAX_REQUESTS,
      true,
    );
    if (rateCheck.limited) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      res.status(429).json({
        ok: false,
        error: 'Too many requests from this device. Please wait a few minutes before trying again.',
      });
      return;
    }

    try {
      const requestNumber = await createSheetOrder({
        name: parsed.data.name,
        whatsapp: parsed.data.whatsapp,
        email: parsed.data.email ?? '',
        weddingDate: parsed.data.weddingDate,
        package: requestedPkg.name,
        design: requestedDesign.name,
        message: parsed.data.message ?? '',
      });

      const whatsappMessage = buildWhatsAppMessage({
        requestNumber,
        name: parsed.data.name,
        packageName: requestedPkg.name,
        packagePrice: requestedPkg.priceLabel,
        designName: requestedDesign.name,
        weddingDate: parsed.data.weddingDate,
        message: parsed.data.message,
      });

      const waNumber = sanitizeWhatsAppNumber(process.env.WHATSAPP_NUMBER);
      const whatsappUrl = waNumber
        ? `https://wa.me/${waNumber}?text=${encodeURIComponent(whatsappMessage)}`
        : null;

      const payload: OrderSuccessResponse = {
        ok: true,
        requestNumber,
        status: 'New',
        whatsappUrl,
        whatsappMessage,
        whatsappConfigured: waNumber !== null,
        packageName: requestedPkg.name,
        designName: requestedDesign.name,
      };

      res.status(201).json(payload);
    } catch (err) {
      if (err instanceof SheetServiceError) {
        res.status(err.statusCode).json({
          ok: false,
          error: err.message,
        });
        return;
      }
      res.status(502).json({
        ok: false,
        error: 'We could not save your request right now. Please try again in a moment.',
      });
    }
  });

  // Admin authentication endpoints
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const ipKey = req.ip || req.socket.remoteAddress || 'unknown';

    if (!verifyMutationOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
      return;
    }

    if (!isAdminAuthConfigured()) {
      res.status(503).json({
        ok: false,
        error: 'Admin login is not configured on the server yet.',
      });
      return;
    }

    const limitCheck = checkSlidingLimit(
      failedLoginBuckets,
      ipKey,
      LOGIN_LIMIT_WINDOW_MS,
      LOGIN_LIMIT_MAX_FAILURES,
      false,
    );
    if (limitCheck.limited) {
      res.setHeader('Retry-After', String(limitCheck.retryAfterSec));
      res.status(429).json({
        ok: false,
        error: 'Too many failed login attempts. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = adminLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: 'Please enter both your username and password.',
      });
      return;
    }

    const ok = verifyAdminCredentials(parsed.data.username, parsed.data.password);
    if (!ok) {
      recordFailedLogin(ipKey);
      res.status(401).json({
        ok: false,
        error: 'Invalid username or password.',
      });
      return;
    }

    failedLoginBuckets.delete(ipKey);
    const token = createSessionToken(parsed.data.username);
    setSessionCookie(res, token);
    res.json({ ok: true, username: parsed.data.username });
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    if (!verifyMutationOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
      return;
    }
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  // Protected admin API routes
  app.get('/api/admin/session', requireAdminAuth, (req: AuthedRequest, res: Response) => {
    res.json({ ok: true, username: req.adminUser ?? '' });
  });

  app.get('/api/admin/orders', requireAdminAuth, async (_req: Request, res: Response) => {
    try {
      const orders = await listSheetOrders();
      const payload: AdminOrdersResponse = {
        ok: true,
        orders,
        totals: computeStatusTotals(orders),
        totalCount: orders.length,
      };
      res.json(payload);
    } catch (err) {
      if (err instanceof SheetServiceError) {
        res.status(err.statusCode).json({ ok: false, error: err.message });
        return;
      }
      res.status(502).json({ ok: false, error: 'Could not load orders right now.' });
    }
  });

  app.patch('/api/admin/orders/:id/status', requireAdminAuth, async (req: Request, res: Response) => {
    if (!verifyMutationOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
      return;
    }

    const orderId = String(req.params.id ?? '').trim();
    if (!orderId || orderId.length > 100) {
      res.status(400).json({ ok: false, error: 'Invalid order ID.' });
      return;
    }

    const parsed = updateOrderStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ ok: false, error: 'Please select a valid order status.' });
      return;
    }

    try {
      await updateSheetOrderStatus(orderId, parsed.data.status);
      res.json({ ok: true, id: orderId, status: parsed.data.status });
    } catch (err) {
      if (err instanceof SheetServiceError) {
        res.status(err.statusCode).json({ ok: false, error: err.message });
        return;
      }
      res.status(502).json({ ok: false, error: 'Could not update status right now.' });
    }
  });

  app.get('/api/admin/orders/export', requireAdminAuth, async (_req: Request, res: Response) => {
    try {
      const orders = await listSheetOrders();
      const csv = buildOrdersCsv(orders);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="vow-and-verse-orders.csv"');
      res.send(`\uFEFF${csv}`);
    } catch (err) {
      if (err instanceof SheetServiceError) {
        res.status(err.statusCode).json({ ok: false, error: err.message });
        return;
      }
      res.status(502).json({ ok: false, error: 'Could not export orders right now.' });
    }
  });

  // Catch-all for unknown API routes
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'Not found' });
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vow & Verse server listening on http://localhost:${PORT}`);
  });

  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
});
