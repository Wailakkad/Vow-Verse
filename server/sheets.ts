import {
  AdminOrder,
  ORDER_STATUSES,
  OrderStatus,
} from '../src/config/validation.ts';

const REQUEST_TIMEOUT_MS = 12_000;

export class SheetServiceError extends Error {
  public readonly statusCode: number;
  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = 'SheetServiceError';
    this.statusCode = statusCode;
  }
}

interface SheetConfig {
  url: string;
  secret: string;
}

function getSheetConfig(): SheetConfig | null {
  const rawUrl = (process.env.SHEET_WEBAPP_URL ?? '').trim();
  const secret = (process.env.SHEET_API_SECRET ?? '').trim();
  if (!rawUrl || !secret) return null;

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    return { url: parsed.toString(), secret };
  } catch {
    return null;
  }
}

export function isSheetsConfigured(): boolean {
  return getSheetConfig() !== null;
}

interface RawSheetResponse {
  ok?: unknown;
  id?: unknown;
  orders?: unknown;
  error?: unknown;
}

/**
 * Sends a single POST request to the configured Google Apps Script Web App.
 * Follows redirects, enforces a timeout, checks JSON `ok === true` even on HTTP 200,
 * never retries automatically, and never logs the URL or secret.
 */
async function callSheets(payload: Record<string, unknown>): Promise<RawSheetResponse> {
  const config = getSheetConfig();
  if (!config) {
    throw new SheetServiceError(
      'Order storage is not configured on the server yet.',
      503,
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(config.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        secret: config.secret,
        ...payload,
      }),
      redirect: 'follow',
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new SheetServiceError(
        'The order storage service timed out. Please try again in a moment.',
        504,
      );
    }
    throw new SheetServiceError(
      'Could not reach order storage. Please try again in a moment.',
      502,
    );
  } finally {
    clearTimeout(timeout);
  }

  let data: RawSheetResponse;
  try {
    data = (await response.json()) as RawSheetResponse;
  } catch {
    throw new SheetServiceError(
      'Order storage returned an unexpected response. Please try again.',
      502,
    );
  }

  // Apps Script often returns HTTP 200 even on application-level errors, so always check `ok`
  if (!response.ok || data.ok !== true) {
    throw new SheetServiceError(
      'Order storage rejected this request. Please try again later.',
      502,
    );
  }

  return data;
}

export interface CreateSheetOrderPayload {
  name: string;
  whatsapp: string;
  email: string;
  weddingDate: string;
  package: string;
  design: string;
  message: string;
}

/** Creates one order row in Google Sheets. Never retried automatically. */
export async function createSheetOrder(order: CreateSheetOrderPayload): Promise<string> {
  const data = await callSheets({
    action: 'create',
    order,
  });

  const id = typeof data.id === 'string' || typeof data.id === 'number'
    ? String(data.id).trim()
    : '';

  if (!id) {
    throw new SheetServiceError(
      'Order storage did not return a request number. Please try again.',
      502,
    );
  }

  return id;
}

function asString(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

function normalizeStatus(value: unknown): OrderStatus {
  const raw = asString(value);
  const match = ORDER_STATUSES.find((s) => s.toLowerCase() === raw.toLowerCase());
  return match ?? 'New';
}

function normalizeOrder(raw: Record<string, unknown>): AdminOrder | null {
  const id = asString(raw.id ?? raw.requestNumber ?? raw.request_number);
  if (!id) return null;

  return {
    id,
    status: normalizeStatus(raw.status),
    name: asString(raw.name),
    whatsapp: asString(raw.whatsapp),
    email: asString(raw.email),
    weddingDate: asString(raw.weddingDate ?? raw.wedding_date),
    packageName: asString(raw.package ?? raw.packageName ?? raw.package_id),
    designName: asString(raw.design ?? raw.designName ?? raw.design_id),
    message: asString(raw.message),
    createdAt: asString(raw.createdAt ?? raw.created_at ?? raw.timestamp),
  };
}

/** Lists all orders from Google Sheets sorted newest first. */
export async function listSheetOrders(): Promise<AdminOrder[]> {
  const data = await callSheets({ action: 'list' });

  if (!Array.isArray(data.orders)) {
    throw new SheetServiceError(
      'Order storage returned an invalid orders list.',
      502,
    );
  }

  const normalized = data.orders
    .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
    .map(normalizeOrder)
    .filter((item): item is AdminOrder => item !== null);

  return normalized.sort((a, b) => {
    const timeA = a.createdAt ? Date.parse(a.createdAt) : Number.NaN;
    const timeB = b.createdAt ? Date.parse(b.createdAt) : Number.NaN;
    if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeA !== timeB) {
      return timeB - timeA;
    }
    return b.id.localeCompare(a.id, undefined, { numeric: true });
  });
}

/** Updates one order status in Google Sheets. */
export async function updateSheetOrderStatus(id: string, status: OrderStatus): Promise<void> {
  await callSheets({
    action: 'status',
    id,
    status,
  });
}
