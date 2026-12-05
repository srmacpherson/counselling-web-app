import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { formatStatusLabel, BOOKING_STATUS_LABELS } from '../lib/statusLabels';
import type { Booking } from '../types';

// Displays a booking and provides rescheduling and cancellation actions.
export function BookingCard({
  booking,
  onRefresh,
  showClientName = true,
  isPrevious = false,
}: {
  booking: Booking;
  onRefresh: () => Promise<void>;
  showClientName?: boolean;
  isPrevious?: boolean;
}) {
  const [rescheduleForm, setRescheduleForm] = useState({
    startsAt: new Date(booking.startsAt).toISOString().slice(0, 16),
    endsAt: new Date(booking.endsAt).toISOString().slice(0, 16),
  });

  useEffect(() => {
    setRescheduleForm({
      startsAt: new Date(booking.startsAt).toISOString().slice(0, 16),
      endsAt: new Date(booking.endsAt).toISOString().slice(0, 16),
    });
  }, [booking.startsAt, booking.endsAt]);

  const handleReschedule = async () => {
    await api(`/api/admin/bookings/${booking.id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        startsAt: rescheduleForm.startsAt,
        endsAt: rescheduleForm.endsAt,
        status: 'SCHEDULED',
      }),
    });
    await onRefresh();
  };

  const handleCancel = async () => {
    await api(`/api/admin/bookings/${booking.id}/cancel`, { method: 'POST' });
    await onRefresh();
  };

  const handleStatusChange = async (status: 'COMPLETED' | 'NO_SHOW') => {
    await api(`/api/admin/bookings/${booking.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await onRefresh();
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          {showClientName ? (
            <p className="font-medium text-slate-900">{booking.client.firstName} {booking.client.lastName ?? ''}</p>
          ) : null}
          {booking.enquiry ? (
            <p className="text-sm text-slate-500">{booking.enquiry.name} · {booking.enquiry.email}</p>
          ) : null}
        </div>
        <span className="inline-flex w-fit rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800">
          {formatStatusLabel(booking.status, BOOKING_STATUS_LABELS)}
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-600">
        {new Date(booking.startsAt).toLocaleString()} to {new Date(booking.endsAt).toLocaleString()}
      </p>
      {booking.location ? <p className="mt-1 text-sm text-slate-500">Location: {booking.location}</p> : null}
      {booking.notes ? <p className="mt-1 text-sm text-slate-500">Notes: {booking.notes}</p> : null}

      {!isPrevious ? (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
            Start
            <input type="datetime-local" value={rescheduleForm.startsAt} onChange={(event) => setRescheduleForm((current) => ({ ...current, startsAt: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900" />
          </label>
          <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
            End
            <input type="datetime-local" value={rescheduleForm.endsAt} onChange={(event) => setRescheduleForm((current) => ({ ...current, endsAt: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900" />
          </label>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {isPrevious && booking.status === 'SCHEDULED' ? (
          <>
            <button type="button" onClick={() => handleStatusChange('COMPLETED')} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-700">Complete</button>
            <button type="button" onClick={() => handleStatusChange('NO_SHOW')} className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 transition hover:bg-amber-100">No show</button>
          </>
        ) : null}
        {!isPrevious ? (
          <>
            <button type="button" onClick={handleReschedule} className="rounded-lg bg-brand-700 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-brand-800">Reschedule</button>
            <button type="button" onClick={handleCancel} disabled={booking.status === 'CANCELLED'} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60">
              {booking.status === 'CANCELLED' ? 'Cancelled' : 'Cancel'}
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
