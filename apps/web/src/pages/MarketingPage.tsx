import { type FormEvent, useState } from 'react';
import { api } from '../lib/api';

const COUNSELLING_AREAS = [
  'Abuse', 'Addiction', 'ADHD', 'Alcoholism', 'Anger management', 'Antisocial personality disorder',
  'Anxiety', 'Behaviour problems', 'Bereavement', 'Bullying', 'Burnout', 'Cancer',
  'Childhood anxiety', 'Childhood bereavement', 'Childhood bullying', 'Childhood depression',
  'Depression', 'Discrimination', 'Drug addiction', 'Dyslexia', 'Dyspraxia', 'Eating disorders',
  'Emotional abuse', 'Family issues', 'Feeling sad', 'Gambling', 'High sensitivity', 'Hoarding',
  'Internet addiction', 'Jealousy', 'Loneliness', 'Low self-confidence', 'Low self-esteem',
  'Mental health', 'Money', 'Narcissistic abuse', 'Neurodiversity', 'Perfectionism',
  'Pet bereavement', 'Phobias', 'Physical abuse', 'Porn addiction', 'Racism', 'Redundancy',
  'Relationship problems', 'Self-harm', 'Separation and divorce', 'Sex addiction', 'Sex problems',
  'Sexual abuse', 'Sexual assault', 'Smoking', 'Social anxiety', 'Stress', 'Suicidal thoughts',
  'Trauma', 'Work-related stress',
];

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
    <main className="min-h-screen bg-[#fbfaf6] text-[#344238]">
      <section className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <a
          href="/admin/login"
          aria-label="Admin login"
          title="Admin login"
          className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#b4c39f] bg-[#fffdf8] text-[#465943] transition hover:bg-[#edf1e7]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c.4-4.3 3.3-7 8-7s7.6 2.7 8 7H4Z" />
          </svg>
        </a>
        <span className="mb-4 inline-flex w-fit rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Counselling practice</span>
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-slate-900 md:text-7xl">
            Hey, I'm Mike. 
            <br />
            <br />
            I'm here to offer a space where you can
            <br />
            be supported, 
            <br />
            talk openly, 
            <br />
            and feel understood.</h1>
          <img
            src="/mike-profile.png"
            alt="Mike, counsellor"
            className="aspect-square w-56 shrink-0 rounded-full object-cover object-top sm:w-60 md:w-72"
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#contact" className="rounded-full bg-[#597052] px-6 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-[#465943]">Get in touch</a>
          <a href="#about" className="rounded-full border border-[#b4c39f] bg-[#fffdf8] px-6 py-3 text-sm font-medium text-[#465943] transition hover:bg-[#edf1e7]">Learn more</a>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft lg:grid-cols-[1fr_2fr]">
          <div>
            
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">About me</p>
            <h2 className="mt-3 text-4xl font-semibold text-slate-900">A calm, collaborative approach</h2>
          </div>
          <div className="space-y-6 text-lg leading-9 text-slate-600 md:text-xl">
            <p>Hey, I'm Mike. I'm a kind, open minded and approachable person. I'm here to offer a space where you can be supported, talk openly, and feel understood.</p>
            <p>I bring a person-centred approach rooted in empathy, clarity, and respect for each individuals' journey. I excel at creating a calm, caring, non-judgemental space that cultivates a strong therapeutic relationship with clients.</p>
            <p>Currently I am offering online sessions via Zoom, and these sessions will be 50 minutes long. I typically work with a planned amount of sessions with a client of between 6 to 12 sessions. This is verbally agreed during our free-of-cost initial chat. This number of sessions can be extended if we both feel it is appropriate when nearing the time.</p>
            <p>If something you've read here today resonates, I hope you get in touch, and we can have an initial chat. You don't have to figure things out alone.</p>
          </div>
        </div>
      </section>

      <section id="qualifications" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Training, qualifications &amp; experience</p>
          <h2 className="mt-3 text-4xl font-semibold text-slate-900">Professional experience and specialist insight</h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-6 text-lg leading-9 text-slate-600 md:text-xl">
              <p>I bring specialist insight into gambling and gaming-related challenges, informed by clinical work and seven years of experience engaging with young people in the amateur esports scene. This background has proven invaluable in building rapport with my youngest clients.</p>
              <p>My knowledge of how companies and online gaming culture can encourage gambling or obsessive play has helped me build trust and understanding—both vital parts of a therapeutic relationship.</p>
              <p>However, my practice is not limited to gaming, gambling, or addiction. I work with a wide variety of concerns, including anxiety, depression, grief, identity struggles, life transitions, relationship difficulties, self-esteem, stress, trauma, workplace pressure, and more.</p>
              <p>I am an accredited BACP-registered practitioner with an MSc in Counselling and Psychotherapy.</p>
              <p>My clinical experience includes over 100 hours of counselling at CGL (Change, Grow, Live) Halton in Runcorn, where I supported individuals navigating addiction, trauma, and recovery. Working alongside teams in opioids, criminal justice, and family wellbeing, I independently managed complex caseloads with excellent supervisory support.</p>
              <p>I received consistently positive feedback from clients, managers, and keyworkers for my compassionate and grounded approach.</p>
            </div>

            <aside className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Accredited member organisations</p>
              <div className="mt-4 space-y-5">
                <a href="https://www.counselling-directory.org.uk/accreditation.html" target="_blank" rel="noreferrer" className="block rounded-xl bg-white p-4">
                  <img src="https://www.counselling-directory.org.uk/includes/counselling-directory.org.uk/images/logos/logo_2.png" alt="BACP" className="h-12 max-w-full object-contain" />
                </a>
                <a href="https://www.counselling-directory.org.uk/counsellors/michael-mellor#accredited-register-scheme" target="_blank" rel="noreferrer" className="block rounded-xl bg-white p-4">
                  <img src="https://www.counselling-directory.org.uk/includes/counselling-directory.org.uk/images/logos/avr/ARM.png" alt="British Association for Counselling and Psychotherapy accredited register membership" className="max-h-20 max-w-full object-contain" />
                </a>
              </div>
            </aside>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Areas of counselling I deal with</h3>
              <ul className="mt-5 grid gap-x-6 gap-y-3 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
                {COUNSELLING_AREAS.map((area) => (
                  <li key={area} className="flex items-start gap-2">
                    <span className="mt-0.5 text-brand-700" aria-hidden="true">✓</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900">Therapies offered</h3>
              <div className="mt-5 rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm font-medium text-brand-800">
                <span className="mr-2" aria-hidden="true">✓</span>Person-centred therapy
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fees" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Fees</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Simple, transparent pricing</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-brand-200 bg-brand-50 p-5"><p className="text-sm font-medium text-brand-700">Initial 30-minute chat</p><p className="mt-3 text-3xl font-semibold text-slate-900">Free</p><p className="mt-3 text-sm leading-6 text-slate-600">An informal opportunity to get to know each other and ask questions about future counselling sessions.</p></article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5"><p className="text-sm font-medium text-slate-500">Counselling session</p><p className="mt-3 text-3xl font-semibold text-slate-900">£45.00</p><p className="mt-3 text-sm leading-6 text-slate-600">A 50-minute individual counselling session.</p></article>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600">I offer an initial 30-minute session to everyone free of charge. This helps us decide whether I am the right counsellor for you and gives you an opportunity to discuss any questions or concerns. Subsequent counselling sessions are £45.00 each.</p>
        </div>
      </section>

      <section id="availability" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
          <div className="mb-8"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">Availability</p><h2 className="mt-3 text-4xl font-semibold text-slate-900">When I work</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-separate border-spacing-2 text-center" aria-label="Mike's weekly availability">
              <thead><tr><th className="p-2 text-left text-sm font-semibold text-slate-600">Time</th>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <th key={day} scope="col" className="rounded-lg bg-slate-100 p-3 text-sm font-semibold text-slate-700">{day}</th>)}</tr></thead>
              <tbody>
                {[
                  { time: 'Early morning', days: ['Wed'] },
                  { time: 'Morning', days: ['Wed'] },
                  { time: 'Early afternoon', days: ['Mon', 'Tue', 'Wed', 'Fri'] },
                  { time: 'Late afternoon', days: ['Mon', 'Wed', 'Fri', 'Sat', 'Sun'] },
                  { time: 'Evening', days: ['Mon', 'Wed', 'Fri', 'Sat', 'Sun'] },
                ].map((availability) => (
                  <tr key={availability.time}>
                    <th scope="row" className="p-3 text-left text-sm font-medium text-slate-600">{availability.time}</th>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <td
                        key={day}
                        className={`rounded-lg border p-3 ${availability.days.includes(day) ? 'border-brand-100 bg-brand-50' : 'border-slate-100 bg-slate-50'}`}
                        aria-label={`${day}, ${availability.time}: ${availability.days.includes(day) ? 'available' : 'not available'}`}
                      >
                        {availability.days.includes(day) ? (
                          <span className="text-lg font-bold text-brand-700" aria-hidden="true">✓</span>
                        ) : (
                          <span className="text-slate-300" aria-hidden="true">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
          <div className="mb-6"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">Contact</p><h2 className="mt-3 text-4xl font-semibold text-slate-900">Ask a question or request a first appointment</h2></div>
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
            <button type="submit" disabled={isSubmitting} className="rounded-lg bg-[#597052] px-4 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-[#465943] disabled:opacity-70 md:col-span-2">{isSubmitting ? 'Sending…' : 'Send enquiry'}</button>
          </form>
        </div>
      </section>
    </main>
  );
}
