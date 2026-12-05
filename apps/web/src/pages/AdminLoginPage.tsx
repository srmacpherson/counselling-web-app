import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import type { User } from '../types';

// Displays the sign-in form and starts an authenticated admin session.
export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('ChangeMeStronglyBeforeUse123!');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      <div className="w-full max-w-md rounded-2xl border border-[#d7dfcc] bg-[#fffdf8] p-8 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#465943]">Admin access</p>
        <h1 className="mt-3 text-3xl font-semibold text-[#344238]">Sign in</h1>
        <p className="mt-2 text-sm text-[#667268]">Use the secure administrative login for Mike&apos;s practice dashboard.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-[#465943]">Email
            <input className="mt-1 w-full rounded-lg border border-[#d7dfcc] bg-[#f7f8f3] px-3 py-2 text-[#344238] outline-none focus:border-[#71855f] focus:ring-2 focus:ring-[#edf1e7]" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label className="block text-sm font-medium text-[#465943]">Password
            <input className="mt-1 w-full rounded-lg border border-[#d7dfcc] bg-[#f7f8f3] px-3 py-2 text-[#344238] outline-none focus:border-[#71855f] focus:ring-2 focus:ring-[#edf1e7]" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </label>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#597052] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#465943] disabled:opacity-70">{isSubmitting ? 'Signing in…' : 'Sign in'}</button>
        </form>
      </div>
    </main>
  );
}
