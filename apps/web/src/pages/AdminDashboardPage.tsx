import { type FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookingCard } from '../components/BookingCard';
import { api } from '../lib/api';
import { ENQUIRY_STATUS_LABELS, formatStatusLabel } from '../lib/statusLabels';
import type { AuditEvent, Booking, Client, DashboardStats, Enquiry, User } from '../types';

// Loads and coordinates dashboard stats, enquiries, clients, bookings, and activity.
export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<DashboardStats>({ openEnquiries: 0, upcomingSessions: 0 });
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activity, setActivity] = useState<{ auditEvents: AuditEvent[] }>({ auditEvents: [] });
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [bookingForm, setBookingForm] = useState({
    clientId: '', enquiryId: '',
    startsAt: new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16),
    endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString().slice(0, 16),
    location: '', notes: '',
  });
  const [openEnquiryActionId, setOpenEnquiryActionId] = useState<string | null>(null);

  const loadDashboard = async () => {
    const [dashboardResponse, enquiryResponse, clientResponse, bookingResponse, activityResponse] = await Promise.all([
      api<{ stats: DashboardStats }>('/api/admin/dashboard'),
      api<{ enquiries: Enquiry[] }>('/api/admin/enquiries'),
      api<{ clients: Client[] }>('/api/admin/clients'),
      api<{ bookings: Booking[] }>('/api/admin/bookings'),
      api<{ auditEvents: AuditEvent[] }>('/api/admin/activity'),
    ]);
    setStats(dashboardResponse.stats);
    setEnquiries(enquiryResponse.enquiries);
    setClients(clientResponse.clients);
    setBookings(bookingResponse.bookings);
    setActivity({ auditEvents: activityResponse.auditEvents });
  };

  useEffect(() => {
    api<{ user: User }>('/api/admin/me').then((response) => setUser(response.user)).catch(() => navigate('/admin/login'));
    loadDashboard().catch(() => navigate('/admin/login'));
  }, [navigate]);

  const handleLogout = async () => { await api('/api/auth/logout', { method: 'POST' }); navigate('/admin/login'); };
  const handleStatusChange = async (enquiryId: string, nextStatus: string) => {
    await api(`/api/admin/enquiries/${enquiryId}/status`, { method: 'PATCH', body: JSON.stringify({ status: nextStatus }) });
    setOpenEnquiryActionId(null);
    await loadDashboard();
  };
  const handleConvertToClient = async (enquiryId: string) => {
    await api(`/api/admin/enquiries/${enquiryId}/convert-to-client`, { method: 'POST' });
    await loadDashboard();
  };
  const handleCopyEmailClick = async (email: string | null) => {
    if (!email || !navigator.clipboard) return;
    await navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    window.setTimeout(() => setCopiedEmail((current) => current === email ? null : current), 1200);
  };
  const handleCreateBooking = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!bookingForm.clientId) return;
    await api('/api/admin/bookings', { method: 'POST', body: JSON.stringify({ ...bookingForm, enquiryId: bookingForm.enquiryId || null }) });
    setBookingForm((current) => ({ ...current, enquiryId: '', location: '', notes: '' }));
    await loadDashboard();
  };

  const handleDeleteEnquiry = async (enquiryId: string) => {
    if (!window.confirm('Are you sure you want to delete this enquiry? This action cannot be undone.')) return;
    await api(`/api/admin/enquiries/${enquiryId}`, { method: 'DELETE' });
    setOpenEnquiryActionId(null);
    await loadDashboard();
    window.alert('Enquiry deleted successfully.');
  };

  const upcomingBookings = bookings.filter((booking) =>
      new Date(booking.startsAt).getTime() >= Date.now() && booking.status === 'SCHEDULED'
    );
    const previousBookings = bookings.filter((booking) =>
      new Date(booking.startsAt).getTime() < Date.now() || booking.status !== 'SCHEDULED'
    );

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-800">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Admin dashboard</p><h1 className="mt-2 text-2xl font-semibold text-slate-900">Welcome{user ? `, ${user.name ?? user.email}` : ''}</h1></div>
          <button type="button" onClick={handleLogout} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700">Log out</button>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"><p className="text-sm text-slate-500">Open enquiries</p><p className="mt-3 text-3xl font-semibold text-slate-900">{stats.openEnquiries}</p></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"><p className="text-sm text-slate-500">Upcoming sessions</p><p className="mt-3 text-3xl font-semibold text-slate-900">{stats.upcomingSessions}</p></div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Inbox</p><h2 className="mt-2 text-xl font-semibold text-slate-900">Recent enquiries</h2>
          <div className="mt-4 space-y-3">
            {enquiries.length === 0 ? <p className="text-sm text-slate-500">No enquiries yet.</p> : enquiries.map((enquiry) => (
              <div key={enquiry.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div><p className="font-medium text-slate-900">{enquiry.name}</p><div className="mt-1 flex items-center gap-2"><p className="text-sm text-slate-500">{enquiry.email ?? 'No email provided'}</p>{enquiry.email ? <button type="button" aria-label={`Copy email address ${enquiry.email}`} title={copiedEmail === enquiry.email ? 'Copied' : `Copy ${enquiry.email}`} onClick={() => handleCopyEmailClick(enquiry.email)} className={`inline-flex h-7 w-7 items-center justify-center rounded-md border ${copiedEmail === enquiry.email ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-300 bg-white text-slate-600'}`}>{copiedEmail === enquiry.email ? '✓' : '⧉'}</button> : null}</div></div>
                  <div className="relative flex items-center gap-3"><span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800">{formatStatusLabel(enquiry.status, ENQUIRY_STATUS_LABELS)}</span><button type="button" onClick={() => setOpenEnquiryActionId(openEnquiryActionId === enquiry.id ? null : enquiry.id)} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">Action</button>{openEnquiryActionId === enquiry.id && <div className="absolute right-0 top-full z-10 mt-2 w-52 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg"><p className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Change status</p>{['NEW', 'AWAITING_RESPONSE', 'CONVERTED_TO_CLIENT', 'CLOSED', 'SPAM'].map((status) => <button key={status} type="button" onClick={() => handleStatusChange(enquiry.id, status)} className={`block w-full px-3 py-2 text-left text-sm hover:bg-slate-50 ${enquiry.status === status ? 'font-medium text-brand-700' : 'text-slate-700'}`}>{formatStatusLabel(status, ENQUIRY_STATUS_LABELS)}</button>) }<div className="my-1 border-t border-slate-200" /><button type="button" onClick={() => handleDeleteEnquiry(enquiry.id)} className="block w-full px-3 py-2 text-left text-sm text-rose-700 hover:bg-rose-50">Delete enquiry</button></div>}</div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{enquiry.message ?? 'No message provided.'}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-slate-500">Received {new Date(enquiry.receivedAt).toLocaleString()}</p>{!enquiry.clientId ? <button type="button" onClick={() => handleConvertToClient(enquiry.id)} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white">Convert to client</button> : <span className="text-xs font-medium text-emerald-700">Client created</span>}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Clients</p><h2 className="mt-2 text-xl font-semibold text-slate-900">Active client list</h2>
            <div className="mt-4 space-y-3">{clients.length === 0 ? <p className="text-sm text-slate-500">No clients yet.</p> : clients.map((client) => (
              <div key={client.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3"><div className="flex items-center justify-between gap-3"><div><p className="font-medium text-slate-900">{client.firstName} {client.lastName ?? ''}</p><p className="text-sm text-slate-500">{client.email ?? 'No email provided'}</p></div><div className="flex items-center gap-2"><Link to={`/admin/clients/${client.id}`} className="rounded-lg border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-800">View profile</Link></div></div><p className="mt-2 text-xs text-slate-500">{client.bookings?.filter((booking) => booking.status !== 'CANCELLED').length ?? 0} upcoming bookings</p></div>
            ))}</div>
          </div>

          <form onSubmit={handleCreateBooking} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Scheduling</p><h2 className="mt-2 text-xl font-semibold text-slate-900">Create booking</h2>
            <div className="mt-4 space-y-4">
              <label className="block text-sm font-medium text-slate-700">Client<select className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2" value={bookingForm.clientId} onChange={(event) => setBookingForm((current) => ({ ...current, clientId: event.target.value }))}><option value="">Select client</option>{clients.map((client) => <option key={client.id} value={client.id}>{client.firstName} {client.lastName ?? ''}</option>)}</select></label>
              <label className="block text-sm font-medium text-slate-700">Related enquiry<select className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2" value={bookingForm.enquiryId} onChange={(event) => setBookingForm((current) => ({ ...current, enquiryId: event.target.value }))}><option value="">No specific enquiry</option>{enquiries.map((enquiry) => <option key={enquiry.id} value={enquiry.id}>{enquiry.name}</option>)}</select></label>
              <div className="grid gap-4 md:grid-cols-2"><label className="block text-sm font-medium text-slate-700">Start<input type="datetime-local" className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2" value={bookingForm.startsAt} onChange={(event) => setBookingForm((current) => ({ ...current, startsAt: event.target.value }))} /></label><label className="block text-sm font-medium text-slate-700">End<input type="datetime-local" className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2" value={bookingForm.endsAt} onChange={(event) => setBookingForm((current) => ({ ...current, endsAt: event.target.value }))} /></label></div>
              <label className="block text-sm font-medium text-slate-700">Location<input className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2" value={bookingForm.location} onChange={(event) => setBookingForm((current) => ({ ...current, location: event.target.value }))} /></label>
              <label className="block text-sm font-medium text-slate-700">Notes<textarea rows={3} className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2" value={bookingForm.notes} onChange={(event) => setBookingForm((current) => ({ ...current, notes: event.target.value }))} /></label>
              <button type="submit" className="w-full rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-medium text-white">Create booking</button>
            </div>
          </form>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Schedule</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">Upcoming bookings</h2>
            <div className="mt-4 space-y-3">
              {upcomingBookings.length === 0 ? <p className="text-sm text-slate-500">No upcoming bookings.</p> : upcomingBookings.map((booking) => <BookingCard key={booking.id} booking={booking} onRefresh={loadDashboard} />)}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">History</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">Previous bookings</h2>
            <div className="mt-4 space-y-3">
              {previousBookings.length === 0 ? <p className="text-sm text-slate-500">No previous bookings.</p> : previousBookings.map((booking) => <BookingCard key={booking.id} booking={booking} onRefresh={loadDashboard} isPrevious />)}
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">Audit trail</p><h2 className="mt-2 text-xl font-semibold text-slate-900">Recent admin activity</h2><div className="mt-4 space-y-3">{activity.auditEvents.length === 0 ? <p className="text-sm text-slate-500">No recent actions.</p> : activity.auditEvents.map((event) => <div key={event.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3"><p className="font-medium text-slate-900">{event.action}</p><p className="text-sm text-slate-500">{event.details ?? 'No details provided.'}</p><p className="mt-1 text-xs text-slate-400">{new Date(event.createdAt).toLocaleString()}</p></div>)}</div></section>
      </div>
    </main>
  );
}
