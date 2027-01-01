import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  LogOut,
  RefreshCw,
  Search,
} from 'lucide-react';
import { STUDIO_COPY } from '../config/studio';
import {
  AdminOrder,
  AdminOrdersResponse,
  ORDER_STATUSES,
  OrderStatus,
} from '../config/validation';

interface AdminDashboardPageProps {
  onRequireLogin: () => void;
  onBackHome: () => void;
}

function buildClientWhatsAppUrl(order: AdminOrder): string | null {
  const digits = order.whatsapp.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return null;
  const greeting = `Hello ${order.name || 'there'}, thank you for your Vow & Verse request (${order.id}) for ${order.designName}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(greeting)}`;
}

function formatDateLabel(raw: string): string {
  if (!raw) return '—';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

const STATUS_STYLE: Record<OrderStatus, string> = {
  New: 'text-[#6B212E]',
  Contacted: 'text-[#3F4B37]',
  Paid: 'text-[#285238]',
  'In progress': 'text-[#6E4F1D]',
  'Draft sent': 'text-[#3E4C63]',
  Delivered: 'text-[#2F3A28]',
  Cancelled: 'text-[#6E6A61]',
};

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  onRequireLogin,
  onBackHome,
}) => {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [totals, setTotals] = useState<Record<OrderStatus, number>>(
    () =>
      Object.fromEntries(ORDER_STATUSES.map((status) => [status, 0])) as Record<
        OrderStatus,
        number
      >,
  );
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [loggingOut, setLoggingOut] = useState(false);

  // Set client-side noindex meta tag while viewing /admin
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Orders Admin — ${STUDIO_COPY.brandName}`;
    let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const created = !meta;
    const prevContent = meta?.getAttribute('content') ?? null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = prevTitle;
      if (created && meta) {
        meta.remove();
      } else if (meta && prevContent !== null) {
        meta.setAttribute('content', prevContent);
      } else if (meta) {
        meta.removeAttribute('content');
      }
    };
  }, []);

  const loadOrders = useCallback(
    async (isManualRefresh = false) => {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const response = await fetch('/api/admin/orders', {
          credentials: 'same-origin',
          cache: 'no-store',
        });

        if (response.status === 401) {
          onRequireLogin();
          return;
        }

        const data = (await response.json().catch(() => ({}))) as Partial<AdminOrdersResponse> & {
          error?: string;
        };

        if (!response.ok || data.ok !== true || !Array.isArray(data.orders)) {
          setError(data.error || 'Could not load orders from Google Sheets.');
          return;
        }

        setOrders(data.orders);
        if (data.totals) {
          setTotals(data.totals);
        }
      } catch {
        setError('Could not reach the server to load orders.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [onRequireLogin],
  );

  useEffect(() => {
    void loadOrders(false);
  }, [loadOrders]);

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    const previousOrders = orders;
    const targetOrder = orders.find((o) => o.id === orderId);
    if (!targetOrder || targetOrder.status === nextStatus) return;

    setError(null);
    setUpdatingId(orderId);

    try {
      const response = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'same-origin',
        body: JSON.stringify({ status: nextStatus }),
      });

      if (response.status === 401) {
        onRequireLogin();
        return;
      }

      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || data.ok !== true) {
        setOrders(previousOrders);
        setError(data.error || 'Could not update the order status.');
        return;
      }

      const updated = orders.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order,
      );
      setOrders(updated);
      const nextTotals = Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0])) as Record<
        OrderStatus,
        number
      >;
      for (const item of updated) {
        nextTotals[item.status] = (nextTotals[item.status] ?? 0) + 1;
      }
      setTotals(nextTotals);
    } catch {
      setOrders(previousOrders);
      setError('Connection error while updating status. No change was confirmed.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
        credentials: 'same-origin',
      });
    } finally {
      setLoggingOut(false);
      onRequireLogin();
    }
  };

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== 'All' && order.status !== statusFilter) return false;
      if (!query) return true;
      const haystack = [
        order.id,
        order.name,
        order.whatsapp,
        order.email,
        order.weddingDate,
        order.packageName,
        order.designName,
        order.message,
        order.status,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [orders, searchQuery, statusFilter]);

  return (
    <div className="paper-linen min-h-[100svh] text-[#22291D]">
      {/* Single-row admin top header */}
      <header className="sticky top-0 z-30 border-b border-[#DDD7CB] bg-[#F6F4EF]/95 px-4 py-3.5 backdrop-blur-sm sm:px-8">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
          <div className="flex min-w-0 items-baseline gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="cursor-pointer font-serif text-[15px] font-medium tracking-[0.2em] whitespace-nowrap text-[#2F3A28] uppercase hover:text-[#6B212E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
            >
              {STUDIO_COPY.brandName}
            </button>
            <span className="hidden text-[12px] text-[#636860] sm:inline">Orders Admin</span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="/api/admin/orders/export"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[5px] border border-[#CCC5B6] bg-[#FBF9F4] px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-[#22291D] transition-colors hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Export CSV</span>
              <span className="sm:hidden">CSV</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[5px] border border-[#3F4B37] px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-[#2F3A28] transition-colors hover:bg-[#3F4B37] hover:text-[#F6F4EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E] disabled:opacity-60"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11.5px] font-medium tracking-[0.2em] text-[#5B6353] uppercase">
              Studio Orders
            </p>
            <h1 className="mt-1.5 font-serif text-[2.25rem] leading-[1.08] font-medium text-[#2F3A28] sm:text-[2.75rem]">
              Order requests
            </h1>
          </div>

          <button
            type="button"
            onClick={() => void loadOrders(true)}
            disabled={refreshing || loading}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[5px] border border-[#CCC5B6] bg-[#FBF9F4] px-4 py-2 text-[13.5px] font-medium whitespace-nowrap text-[#22291D] transition-colors hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E] disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
        </div>

        {/* Totals by status — clean interactive hairline strip */}
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          <button
            type="button"
            onClick={() => setStatusFilter('All')}
            aria-pressed={statusFilter === 'All'}
            className={`flex cursor-pointer flex-col items-start rounded-[6px] border px-3.5 py-2.5 text-left transition-colors ${
              statusFilter === 'All'
                ? 'border-[#6B212E] bg-[#FBF9F4]'
                : 'border-[#DDD7CB] bg-[#F6F4EF] hover:border-[#B6AE9C]'
            }`}
          >
            <span className="text-[11.5px] text-[#5B6353]">All</span>
            <span className="mt-0.5 font-serif text-[1.6rem] leading-none font-medium text-[#22291D] tabular-nums">
              {orders.length}
            </span>
          </button>

          {ORDER_STATUSES.map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                aria-pressed={active}
                className={`flex cursor-pointer flex-col items-start rounded-[6px] border px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? 'border-[#6B212E] bg-[#FBF9F4]'
                    : 'border-[#DDD7CB] bg-[#F6F4EF] hover:border-[#B6AE9C]'
                }`}
              >
                <span className="truncate text-[11.5px] text-[#5B6353]">{status}</span>
                <span className="mt-0.5 font-serif text-[1.6rem] leading-none font-medium text-[#22291D] tabular-nums">
                  {totals[status] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & status filter controls */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7063]"
              aria-hidden="true"
            />
            <label htmlFor="admin-search" className="sr-only">
              Search orders
            </label>
            <input
              id="admin-search"
              type="search"
              placeholder="Search name, ID, WhatsApp, design, or message…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[44px] w-full rounded-[5px] border border-[#CCC5B6] bg-[#FBF9F4] py-2 pr-4 pl-10 text-[14px] text-[#22291D] placeholder:text-[#8A877B] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6B212E]"
            />
          </div>

          <div className="sm:w-52">
            <label htmlFor="admin-status-filter" className="sr-only">
              Filter by status
            </label>
            <select
              id="admin-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | OrderStatus)}
              className="min-h-[44px] w-full rounded-[5px] border border-[#CCC5B6] bg-[#FBF9F4] px-3.5 py-2 text-[14px] text-[#22291D] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6B212E]"
            >
              <option value="All">All statuses ({orders.length})</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status} ({totals[status] ?? 0})
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-[5px] border border-[#6B212E]/35 bg-[#6B212E]/6 px-4 py-3 text-[13.5px] text-[#5C1925]"
          >
            {error}
          </div>
        )}

        {/* Loading & empty states */}
        {loading ? (
          <div className="mt-10 border-y border-[#DDD7CB] py-16 text-center text-[14.5px] text-[#555C4E]">
            Loading orders…
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="mt-10 border-y border-[#DDD7CB] py-16 text-center">
            <p className="font-serif text-[1.55rem] text-[#2F3A28]">No matching orders</p>
            <p className="mt-1 text-[13.5px] text-[#555C4E]">
              {orders.length === 0
                ? 'New requests submitted from the site will appear here.'
                : 'Try adjusting your search query or status filter.'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table view */}
            <div className="mt-7 hidden overflow-x-auto rounded-[8px] border border-[#DDD7CB] bg-[#FBF9F4] lg:block">
              <table className="w-full min-w-[980px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-[#DDD7CB] bg-[#EFECE4] text-[12px] font-medium text-[#4E5547]">
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Wedding Date</th>
                    <th className="px-4 py-3">Design &amp; Package</th>
                    <th className="px-4 py-3">Notes</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Contact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E2D7]">
                  {filteredOrders.map((order) => {
                    const waUrl = buildClientWhatsAppUrl(order);
                    return (
                      <tr key={order.id} className="align-top transition-colors hover:bg-[#F6F4EF]/65">
                        <td className="px-4 py-4 whitespace-nowrap">
                          <p className="font-mono text-[12.5px] font-medium text-[#22291D] tabular-nums">
                            {order.id}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#636860] tabular-nums">
                            {formatDateLabel(order.createdAt)}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-medium text-[#22291D]">{order.name || '—'}</p>
                          <p className="mt-0.5 text-[12.5px] text-[#555C4E] tabular-nums">
                            {order.whatsapp || '—'}
                          </p>
                          {order.email && (
                            <p className="mt-0.5 text-[12px] text-[#636860]">{order.email}</p>
                          )}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-[#22291D] tabular-nums">
                          {order.weddingDate || '—'}
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-medium text-[#22291D]">{order.designName || '—'}</p>
                          <p className="mt-0.5 text-[12.5px] text-[#555C4E]">
                            {order.packageName || '—'}
                          </p>
                        </td>
                        <td className="max-w-[230px] px-4 py-4 text-[13px] leading-[1.45] text-[#555C4E]">
                          {order.message ? (
                            <p className="line-clamp-3">{order.message}</p>
                          ) : (
                            <span className="text-[#9A9589]">—</span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <label htmlFor={`status-desk-${order.id}`} className="sr-only">
                            Status for {order.name}
                          </label>
                          <select
                            id={`status-desk-${order.id}`}
                            value={order.status}
                            disabled={updatingId === order.id}
                            onChange={(e) =>
                              void handleStatusChange(order.id, e.target.value as OrderStatus)
                            }
                            className={`min-h-[38px] rounded-[5px] border border-[#CCC5B6] bg-[#F6F4EF] px-2.5 py-1 text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6B212E] disabled:opacity-60 ${STATUS_STYLE[order.status]}`}
                          >
                            {ORDER_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-4 text-right whitespace-nowrap">
                          {waUrl ? (
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[5px] bg-[#6B212E] px-3.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap text-[#F6F4EF] transition-colors hover:bg-[#571824] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E]"
                            >
                              <span>WhatsApp</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-[12px] text-[#8A877B]">No number</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile card list view (390px baseline) */}
            <div className="mt-6 space-y-4 lg:hidden">
              {filteredOrders.map((order) => {
                const waUrl = buildClientWhatsAppUrl(order);
                return (
                  <article
                    key={order.id}
                    className="rounded-[8px] border border-[#DDD7CB] bg-[#FBF9F4] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[12px] font-medium text-[#5B6353] tabular-nums">
                          {order.id} · {formatDateLabel(order.createdAt)}
                        </p>
                        <h2 className="mt-1 truncate font-serif text-[1.45rem] leading-[1.15] font-medium text-[#22291D]">
                          {order.name || '—'}
                        </h2>
                      </div>
                      <span
                        className={`shrink-0 text-[12.5px] font-medium ${STATUS_STYLE[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5 border-t border-[#E7E2D7] pt-3 text-[13.5px] text-[#454D3E]">
                      <p>
                        <span className="text-[#6B7063]">Design: </span>
                        <span className="font-medium text-[#22291D]">{order.designName || '—'}</span>
                      </p>
                      <p>
                        <span className="text-[#6B7063]">Package: </span>
                        <span>{order.packageName || '—'}</span>
                      </p>
                      <p className="tabular-nums">
                        <span className="text-[#6B7063]">Wedding date: </span>
                        <span>{order.weddingDate || '—'}</span>
                      </p>
                      <p className="tabular-nums">
                        <span className="text-[#6B7063]">WhatsApp: </span>
                        <span>{order.whatsapp || '—'}</span>
                      </p>
                      {order.email && (
                        <p className="break-all">
                          <span className="text-[#6B7063]">Email: </span>
                          <span>{order.email}</span>
                        </p>
                      )}
                      {order.message && (
                        <p className="pt-1 text-[13px] leading-[1.5] text-[#555C4E]">
                          {order.message}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                      <select
                        aria-label={`Status for ${order.name}`}
                        value={order.status}
                        disabled={updatingId === order.id}
                        onChange={(e) =>
                          void handleStatusChange(order.id, e.target.value as OrderStatus)
                        }
                        className="min-h-[44px] flex-1 rounded-[5px] border border-[#CCC5B6] bg-[#F6F4EF] px-3 py-2 text-[14px] font-medium text-[#22291D] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6B212E] disabled:opacity-60"
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      {waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[5px] bg-[#6B212E] px-5 py-2 text-[14px] font-medium whitespace-nowrap text-[#F6F4EF] transition-colors hover:bg-[#571824]"
                        >
                          <span>WhatsApp</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
};
