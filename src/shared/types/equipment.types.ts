export type EquipmentStatus =
  | "OPERATIVO"
  | "CON_FALLA"
  | "EN_MANTENIMIENTO"
  | "FUERA_DE_SERVICIO";

export interface Equipment {
  id: number;

  inventoryCode: string;
  name: string;
  type: string;

  brand: string;
  model: string;
  serialNumber: string;

  locationId: number;
  status: EquipmentStatus;

  registrationDate: string;
  lastMaintenanceDate: string | null;
  nextMaintenanceDate: string | null;

  isActive: boolean;
}