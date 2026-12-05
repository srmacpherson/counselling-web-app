export type User = {
  id: string;
  email: string;
  name: string | null;
};

export type Enquiry = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string | null;
  status: string;
  preferredContactMethod: string | null;
  receivedAt: string;
  clientId: string | null;
};

export type Client = {
  id: string;
  firstName: string;
  lastName: string | null;
  email: string | null;
  phone: string | null;
  preferredContactMethod: string | null;
  createdAt: string;
  bookings?: Booking[];
};

export type Booking = {
  id: string;
  clientId: string;
  enquiryId: string | null;
  startsAt: string;
  endsAt: string;
  status: string;
  location: string | null;
  notes: string | null;
  cancelledAt?: string | null;
  timezone?: string | null;
  client: Client;
  enquiry?: {
    id: string;
    name: string;
    email: string | null;
    status: string;
  } | null;
};

export type AuditEvent = {
  id: string;
  action: string;
  details: string | null;
  entityType: string;
  entityId: string;
  createdAt: string;
};

export type DashboardStats = {
  openEnquiries: number;
  upcomingSessions: number;
};
