import { type FormEvent, useState } from 'react';
import { api } from '../lib/api';

// Displays the public practice website and handles the contact enquiry form.
export function MarketingPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', preferredContactMethod: 'EMAIL' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      await api<{ ok: true }>('/api/enquiries', { method: 'POST', body: JSON.stringify(form) });
      setSuccessMessage('Thanks for your message. Mike will be in touch soon.');
      setForm({ name: '', email: '', phone: '', message: '', preferredContactMethod: 'EMAIL' });
    } catch (submissionError) {
      setErrorMessage(submissionError instanceof Error ? submissionError.message : 'Unable to send your enquiry right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-stone-50 text-slate-800">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <span className="mb-4 inline-flex w-fit rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Counselling practice</span>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">Calm, professional support for life&apos;s difficult moments.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">This public-facing website is being scaffolded for Mike&apos;s counselling practice. The first milestone establishes a responsive marketing site, a secure admin login and a production-minded data model.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#contact" className="rounded-full bg-brand-700 px-6 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-brand-800">Get in touch</a>
          <a href="#about" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">Learn more</a>
          <a href="/admin/login" className="rounded-full border border-brand-200 bg-brand-50 px-6 py-3 text-sm font-medium text-brand-800 transition hover:bg-brand-100">Admin login</a>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
          <div className="mb-6"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Contact</p><h2 className="mt-2 text-3xl font-semibold text-slate-900">Ask a question or request a first appointment</h2></div>
          <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-700">Name
              <input className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} required />
            </label>
            <label className="block text-sm font-medium text-slate-700">Preferred contact method
              <select className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900" value={form.preferredContactMethod} onChange={(event) => setForm((current) => ({ ...current, preferredContactMethod: event.target.value }))}><option value="EMAIL">Email</option><option value="PHONE">Phone</option></select>
            </label>
            <label className="block text-sm font-medium text-slate-700">Email
              <input type="email" className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} required={form.preferredContactMethod === 'EMAIL'} placeholder={form.preferredContactMethod === 'PHONE' ? 'Optional' : 'user@example.com'} />
            </label>
            <label className="block text-sm font-medium text-slate-700">Mobile number
              <input type="tel" inputMode="numeric" maxLength={11} pattern="[0-9]{11}" className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value.replace(/\D/g, '').slice(0, 11) }))} required={form.preferredContactMethod === 'PHONE'} placeholder={form.preferredContactMethod === 'EMAIL' ? 'Optional' : '11-digit mobile number'} />
            </label>
            <label className="block text-sm font-medium text-slate-700 md:col-span-2">Message
              <textarea rows={5} className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900" value={form.message} onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))} onFocus={(event) => { if (!form.message) setForm((current) => ({ ...current, message: event.target.placeholder })); }} required placeholder="I would like to request a first appointment." />
            </label>
            {successMessage ? <p className="text-sm text-emerald-600 md:col-span-2">{successMessage}</p> : null}
            {errorMessage ? <p className="text-sm text-red-600 md:col-span-2">{errorMessage}</p> : null}
            <button type="submit" disabled={isSubmitting} className="rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-70 md:col-span-2">{isSubmitting ? 'Sending…' : 'Send enquiry'}</button>
          </form>
        </div>
      </section>
    </main>
  );
}
