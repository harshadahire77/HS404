
export const stages = [
  "Enquiry",
  "Quoted",
  "Approved",
  "Design",
  "Development",
  "Testing",
  "Delivered",
  "Closed",
] as const;

export const taskStates = [
  "To do",
  "In progress",
  "Done",
] as const;

export const ticketStates = [
  "Open",
  "In progress",
  "Resolved",
] as const;

// Project

export type Project = {
  id: string;
  code: string;
  client_id: string | null;
  name: string;
  email: string;
  service: string;
  budget: string;
  details: string;
  stage: (typeof stages)[number];
  progress: number;
  created_at: string;
  updated_at: string;
};

// Common database row

export type Row = {
  id: string;
  project_id: string;
  created_at: string;
  updated_at?: string;
};

// Quotation

export type Quote = Row & {
  amount: number;
  scope: string;
  timeline: string;
  status: "Pending" | "Accepted" | "Rejected";
  updated_at: string;
};

// Project tasks

export type Task = Row & {
  title: string;
  assignee: string;
  due_date: string | null;
  status: (typeof taskStates)[number];
};

// Messages

export type Message = Row & {
  sender_id: string;
  sender_role: "Admin" | "Client";
  body: string;
};

// Shared files

export type SharedFile = Row & {
  name: string;
  size: number;
  uploader_id: string;
};

// Support tickets

export type Ticket = Row & {
  subject: string;
  body: string;
  reply: string;
  status: (typeof ticketStates)[number];
};

// Invoices

export type Invoice = Row & {
  code: string;
  description: string;
  amount: number;
  due_date: string | null;
  status: "Unpaid" | "Paid";
  paid_at: string | null;
  payment_mode: "test" | "live" | null;
};

// Client feedback

export type Feedback = Row & {
  rating: number;
  body: string;
};

// Complete workspace data

export type Workspace = {
  role: "Admin" | "Client";
  userId: string;
  projects: Project[];
  quotes: Quote[];
  tasks: Task[];
  messages: Message[];
  files: SharedFile[];
  tickets: Ticket[];
  invoices: Invoice[];
  feedback: Feedback[];
  readAt: string;
  paymentMode: "test" | "live" | "disabled";
};

// Indian currency formatter

export const money = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(paise / 100);
