import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { BookingCard } from '../components/BookingCard';
import { api } from '../lib/api';
import type { AuditEvent, Booking, Client } from '../types';

// Loads one client and shows their contact details, schedule, and audit trail.
export function ClientDetailPage() {
  const navigate = useNavigate();
  const { clientId } = useParams();
  const [client, setClient] = useState<(Client & { bookings: Booking[]; auditEvents?: AuditEvent[] }) | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadClient = async () => {
    if (!clientId) return;
    const response = await api<{ client: Client & { bookings: Booking[]; auditEvents?: AuditEvent[] } }>(`/api/admin/clients/${clientId}`);
    setClient(response.client);
  };

  useEffect(() => {
    if (!clientId) {
      navigate('/admin');
      return;
    }
    loadClient().catch(() => navigate('/admin')).finally(() => setIsLoading(false));
  }, [clientId, navigate]);

  const upcomingBookings = (client?.bookings ?? []).filter((booking) => {
    return new Date(booking.startsAt).getTime() >= Date.now() && booking.status === 'SCHEDULED';
  });
  const previousBookings = (client?.bookings ?? []).filter((booking) => {
    return new Date(booking.startsAt).getTime() < Date.now() || booking.status !== 'SCHEDULED';
  });

  const handleDeleteClient = async () => {
    if (!client) return;

    const clientName = `${client.firstName} ${client.lastName ?? ''}`.trim() || 'Client';
    if (!window.confirm(`Delete ${clientName}? This will permanently remove this client and their contact details.`)) return;

    await api(`/api/admin/clients/${client.id}`, { method: 'DELETE' });
    window.alert('Client deleted successfully.');
    navigate('/admin');
  };

  if (isLoading) return <main className="flex min-h-screen items-center justify-center bg-[#fbfaf6] text-[#667268]">Loading client schedule…</main>;
  if (!client) return <Navigate to="/admin" replace />;

  return (
    <main className="min-h-screen bg-[#fbfaf6] p-6 text-[#344238]">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#d7dfcc] bg-[#fffdf8] p-5 shadow-soft md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#465943]">Client profile</p>
            <h1 className="mt-2 text-2xl font-semibold text-[#344238]">{client.firstName} {client.lastName ?? ''}</h1>
            <p className="mt-1 text-sm text-[#667268]">{client.email ?? 'No email on file'}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/admin" className="rounded-lg border border-[#d7dfcc] bg-[#fffdf8] px-4 py-2 text-sm font-medium text-[#465943] transition hover:bg-[#edf1e7]">Back to dashboard</Link>
            <button type="button" onClick={handleDeleteClient} className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100">Delete client</button>
          </div>
        </header>

        <section className="mb-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#d7dfcc] bg-[#fffdf8] p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#465943]">Overview</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-[#f7f8f3] p-3"><p className="text-sm text-[#667268]">Upcoming</p><p className="mt-2 text-2xl font-semibold text-[#344238]">{upcomingBookings.length}</p></div>
              <div className="rounded-xl bg-[#f7f8f3] p-3"><p className="text-sm text-[#667268]">History</p><p className="mt-2 text-2xl font-semibold text-[#344238]">{previousBookings.length}</p></div>
            </div>
          </div>
          <div className="rounded-2xl border border-[#d7dfcc] bg-[#fffdf8] p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#465943]">Contact</p>
            <div className="mt-4 space-y-3 text-sm text-[#667268]">
              <p>Email: {client.email ?? 'Not provided'}</p>
              <p>Phone: {client.phone ?? 'Not provided'}</p>
              <p>Contact method: {client.preferredContactMethod ? client.preferredContactMethod.toLowerCase() : 'Not set'}</p>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#d7dfcc] bg-[#fffdf8] p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#465943]">Upcoming bookings</p>
            <div className="mt-4 space-y-3">
              {upcomingBookings.length === 0 ? <p className="text-sm text-[#667268]">No upcoming bookings.</p> : upcomingBookings.map((booking) => <BookingCard key={booking.id} booking={booking} onRefresh={loadClient} showClientName={false} />)}
            </div>
          </div>
          <div className="rounded-2xl border border-[#d7dfcc] bg-[#fffdf8] p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#465943]">Previous bookings</p>
            <div className="mt-4 space-y-3">
              {previousBookings.length === 0 ? <p className="text-sm text-[#667268]">No previous bookings.</p> : previousBookings.map((booking) => <BookingCard key={booking.id} booking={booking} onRefresh={loadClient} showClientName={false} isPrevious />)}
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#d7dfcc] bg-[#fffdf8] p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#465943]">Events</p>
          <div className="mt-4 space-y-3">
            {(client.auditEvents ?? []).length === 0 ? <p className="text-sm text-[#667268]">No communications or updates recorded yet.</p> : (client.auditEvents ?? []).map((event) => (
              <div key={event.id} className="rounded-xl border border-[#d7dfcc] bg-[#f7f8f3] p-3">
                <p className="font-medium text-[#344238]">{event.action}</p><p className="text-sm text-[#667268]">{event.details ?? 'No details provided.'}</p><p className="mt-1 text-xs text-[#667268]">{new Date(event.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
