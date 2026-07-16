import type { TicketStatus } from "./ticket.types";

export interface TicketHistory {
  id: number;
  ticketId: number;

  previousStatus: TicketStatus | null;
  newStatus: TicketStatus;

  comment: string;
  performedByUserId: number;

  createdAt: string;
}