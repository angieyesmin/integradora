export const TICKET_STATUSES = [
  "PENDIENTE",
  "ASIGNADO",
  "EN_PROCESO",
  "EN_ESPERA",
  "SUSPENDIDO_MATERIAL",
  "RESUELTO",
  "CERRADO",
  "CANCELADO",
] as const;

export type TicketStatus =
  (typeof TICKET_STATUSES)[number];

export const TICKET_PRIORITIES = [
  "BAJA",
  "MEDIA",
  "ALTA",
  "CRITICA",
] as const;

export type TicketPriority =
  (typeof TICKET_PRIORITIES)[number];

export type ReportedUrgency =
  | "BAJA"
  | "MEDIA"
  | "ALTA";

export interface TicketEvidence {
  id: number;
  ticketId: number;
  fileName: string;
  fileUrl: string;
  fileType: string;
  uploadedAt: string;
}

export interface Ticket {
  id: number;
  folio: string;
  title: string;
  description: string;

  categoryId: number;
  locationId: number;
  equipmentId: number | null;

  reporterId: number;
  assignedTechnicianId: number | null;

  reportedUrgency: ReportedUrgency;
  calculatedPriority: TicketPriority;

  status: TicketStatus;

  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;

  evidence?: TicketEvidence[];
}

export interface CreateTicketData {
  title: string;
  description: string;

  categoryId: number;
  locationId: number;
  equipmentId: number | null;

  reporterId: number;

  reportedUrgency: ReportedUrgency;

  affectsMultipleUsers: boolean;
  interruptsEssentialService: boolean;
  securityRisk: boolean;

  evidenceFiles: File[];
}

export interface TicketFilters {
  search: string;
  status: TicketStatus | "TODOS";
  priority: TicketPriority | "TODAS";
  technicianId: number | null;
}