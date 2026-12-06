import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import type { User } from '../types';

// Displays the sign-in form and starts an authenticated admin session.
export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await api<{ user: User }>('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      navigate('/admin');
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to log in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fbfaf6] p-6">
      <div className="relative w-full max-w-md rounded-2xl border border-[#d7dfcc] bg-[#fffdf8] p-8 shadow-soft">
        <a
          href="/"
          aria-label="Return to homepage"
          title="Return to homepage"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#b4c39f] bg-[#f7f8f3] text-[#465943] transition hover:bg-[#edf1e7]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5.5 9.5V21h13V9.5M9.5 21v-6h5v6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#465943]">Admin access</p>
        <h1 className="mt-3 text-3xl font-semibold text-[#344238]">Sign in</h1>
        <p className="mt-2 text-sm text-[#667268]">Use the secure administrative login for Mike&apos;s practice dashboard.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-[#465943]">Email
            <input className="mt-1 w-full rounded-lg border border-[#d7dfcc] bg-[#f7f8f3] px-3 py-2 text-[#344238] outline-none focus:border-[#71855f] focus:ring-2 focus:ring-[#edf1e7]" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label className="block text-sm font-medium text-[#465943]">Password
            <div className="relative mt-1">
              <input
                className="w-full rounded-lg border border-[#d7dfcc] bg-[#f7f8f3] px-3 py-2 pr-11 text-[#344238] outline-none focus:border-[#71855f] focus:ring-2 focus:ring-[#edf1e7]"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#667268] transition hover:bg-[#edf1e7] hover:text-[#465943]"
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                    <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.8 5.2A10.8 10.8 0 0112 5c5.5 0 9 7 9 7a15 15 0 01-2.1 3.1M6.6 6.6C4.2 8.2 3 12 3 12s3.5 7 9 7a9.8 9.8 0 003.4-.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                    <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </label>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#597052] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#465943] disabled:opacity-70">{isSubmitting ? 'Signing in…' : 'Sign in'}</button>
        </form>
      </div>
    </main>
  );
}
