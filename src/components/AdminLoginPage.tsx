import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { STUDIO_COPY } from '../config/studio';
import { BrandCrest } from './BotanicalMarks';

interface AdminLoginPageProps {
  onSuccess: () => void;
  onBackHome: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onSuccess, onBackHome }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  // Add client-side noindex meta tag while viewing admin pages
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Admin Sign In — ${STUDIO_COPY.brandName}`;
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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    setError(null);
    if (!username.trim() || !password) {
      setError('Please enter both your username and password.');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'same-origin',
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || data.ok !== true) {
        setError(data.error || 'Could not sign in. Please check your credentials and try again.');
        return;
      }

      onSuccess();
    } catch {
      setError('Connection error while signing in. Please try again.');
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <main className="paper-linen flex min-h-[100svh] flex-col items-center justify-center px-6 py-12 text-[#22291D]">
      <div className="w-full max-w-[420px]">
        <div className="flex flex-col items-center text-center">
          <BrandCrest className="mb-2 h-8 w-11" />
          <p className="font-serif text-[13px] tracking-[0.26em] text-[#3F4B37] uppercase">
            {STUDIO_COPY.brandName}
          </p>
          <h1 className="mt-6 font-serif text-[2.35rem] leading-[1.06] font-medium text-[#2F3A28]">
            Studio Admin
          </h1>
          <p className="mt-2 text-[14.5px] text-[#555C4E]">
            Sign in to view and manage wedding invitation orders.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-5 rounded-[8px] border border-[#DDD7CB] bg-[#FBF9F4] p-6 sm:p-8"
        >
          {error && (
            <div
              role="alert"
              className="rounded-[5px] border border-[#6B212E]/35 bg-[#6B212E]/6 px-4 py-3 text-[13.5px] leading-[1.5] text-[#5C1925]"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-username"
              className="block text-[13.5px] font-medium text-[#22291D]"
            >
              Username
            </label>
            <input
              id="admin-username"
              name="username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-[5px] border border-[#CCC5B6] bg-[#FBF9F4] px-3.5 py-2.5 text-[15px] text-[#22291D] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6B212E]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[13.5px] font-medium text-[#22291D]"
            >
              Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-[5px] border border-[#CCC5B6] bg-[#FBF9F4] px-3.5 py-2.5 text-[15px] text-[#22291D] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6B212E]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[5px] bg-[#6B212E] px-6 py-2.5 text-[14.5px] font-medium whitespace-nowrap text-[#F6F4EF] transition-colors hover:bg-[#571824] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E] disabled:cursor-not-allowed disabled:opacity-65"
          >
            <span>{isSubmitting ? 'Signing in…' : 'Sign in'}</span>
            {!isSubmitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#3F4B37] underline decoration-[#3F4B37]/40 underline-offset-4 transition-colors hover:text-[#6B212E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Vow &amp; Verse</span>
          </button>
        </div>
      </div>
    </main>
  );
};
