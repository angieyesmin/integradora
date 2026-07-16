export type TechnicianAvailability =
  | "DISPONIBLE"
  | "OCUPADO"
  | "NO_DISPONIBLE";

export interface Technician {
  id: number;
  userId: number;

  fullName: string;
  email: string;

  specialty: string;
  availability: TechnicianAvailability;

  activeTicketCount: number;
  maximumCapacity: number;

  isActive: boolean;
}