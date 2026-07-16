import type {
  TicketPriority,
  TicketStatus,
} from "../types";

export const TICKET_STATUS_LABELS: Record<
  TicketStatus,
  string
> = {
  PENDIENTE: "Pendiente",
  ASIGNADO: "Asignado",
  EN_PROCESO: "En proceso",
  EN_ESPERA: "En espera",
  SUSPENDIDO_MATERIAL: "Suspendido por material",
  RESUELTO: "Resuelto",
  CERRADO: "Cerrado",
  CANCELADO: "Cancelado",
};

export const TICKET_PRIORITY_LABELS: Record<
  TicketPriority,
  string
> = {
  BAJA: "Baja",
  MEDIA: "Media",
  ALTA: "Alta",
  CRITICA: "Crítica",
};

export const ALLOWED_TICKET_TRANSITIONS: Record<
  TicketStatus,
  TicketStatus[]
> = {
  PENDIENTE: ["ASIGNADO", "CANCELADO"],

  ASIGNADO: [
    "PENDIENTE",
    "EN_PROCESO",
    "CANCELADO",
  ],

  EN_PROCESO: [
    "EN_ESPERA",
    "SUSPENDIDO_MATERIAL",
    "RESUELTO",
  ],

  EN_ESPERA: [
    "EN_PROCESO",
    "CANCELADO",
  ],

  SUSPENDIDO_MATERIAL: [
    "EN_PROCESO",
    "CANCELADO",
  ],

  RESUELTO: [
    "CERRADO",
    "EN_PROCESO",
  ],

  CERRADO: [],

  CANCELADO: [],
};