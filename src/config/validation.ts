import { z } from 'zod';
import {
  DesignId,
  INVITATION_DESIGNS,
  PackageId,
  STUDIO_PACKAGES,
} from './studio.ts';

const PACKAGE_IDS = STUDIO_PACKAGES.map((pkg) => pkg.id) as [PackageId, ...PackageId[]];
const DESIGN_IDS = INVITATION_DESIGNS.map((design) => design.id) as [DesignId, ...DesignId[]];

export const ORDER_STATUSES = [
  'New',
  'Contacted',
  'Paid',
  'In progress',
  'Draft sent',
  'Delivered',
  'Cancelled',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const WHATSAPP_PATTERN = /^\+\d{7,15}$/;

export function normalizeWhatsAppInput(raw: string): string {
  const cleaned = raw.trim().replace(/[\s\-().]/g, '');
  if (!cleaned) return '';
  return cleaned.startsWith('00') ? `+${cleaned.slice(2)}` : cleaned;
}

export const orderRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Please keep your name under 100 characters.'),
  whatsapp: z
    .string()
    .transform(normalizeWhatsAppInput)
    .refine(
      (val) => WHATSAPP_PATTERN.test(val),
      'Include your country code and number, for example +33 6 12 34 56 78.',
    ),
  email: z
    .union([
      z.literal(''),
      z.string().trim().email('Please enter a valid email address.').max(160),
    ])
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined)),
  weddingDate: z
    .string()
    .trim()
    .refine((val) => ISO_DATE_PATTERN.test(val), 'Please choose your wedding date.')
    .refine((val) => {
      const parsed = new Date(`${val}T00:00:00Z`);
      if (Number.isNaN(parsed.getTime())) return false;
      const [y, m, d] = val.split('-').map(Number);
      return (
        parsed.getUTCFullYear() === y &&
        parsed.getUTCMonth() + 1 === m &&
        parsed.getUTCDate() === d
      );
    }, 'Please enter a valid calendar date.'),
  packageId: z.enum(PACKAGE_IDS, {
    message: 'Please select a package.',
  }),
  designId: z.enum(DESIGN_IDS, {
    message: 'Please select a design.',
  }),
  message: z
    .string()
    .trim()
    .max(1200, 'Please keep your message under 1,200 characters.')
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined)),
  // Honeypot field — must stay empty for legitimate submissions
  website: z.string().max(200).optional(),
});

export type OrderRequestInput = z.infer<typeof orderRequestSchema>;

export const adminLoginSchema = z.object({
  username: z.string().trim().min(1, 'Please enter your username.').max(120),
  password: z.string().min(1, 'Please enter your password.').max(200),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES, {
    message: 'Please choose a valid order status.',
  }),
});

export interface OrderSuccessResponse {
  ok: true;
  requestNumber: string;
  status: 'New';
  whatsappUrl: string | null;
  whatsappMessage: string;
  whatsappConfigured: boolean;
  packageName: string;
  designName: string;
}

export interface AdminOrder {
  id: string;
  status: OrderStatus;
  name: string;
  whatsapp: string;
  email: string;
  weddingDate: string;
  packageName: string;
  designName: string;
  message: string;
  createdAt: string;
}

export interface AdminOrdersResponse {
  ok: true;
  orders: AdminOrder[];
  totals: Record<OrderStatus, number>;
  totalCount: number;
}

export interface PublicStudioConfig {
  whatsappConfigured: boolean;
  instagramUrl: string | null;
}
