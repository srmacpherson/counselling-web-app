export const BOOKING_STATUS_LABELS: Record<string, string> = {
  SCHEDULED: 'Scheduled',
  CANCELLED: 'Cancelled',
  COMPLETED: 'Completed',
  NO_SHOW: 'No show',
};

export const ENQUIRY_STATUS_LABELS: Record<string, string> = {
  NEW: 'New',
  AWAITING_RESPONSE: 'Awaiting response',
  CONVERTED_TO_CLIENT: 'Converted to client',
  CLOSED: 'Closed',
  SPAM: 'Spam',
};

// Converts stored status values into consistent human-readable labels.
export function formatStatusLabel(value: string, labels: Record<string, string>) {
  return labels[value] ?? value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}
