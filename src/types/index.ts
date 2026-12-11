// ─── Tablero de Acciones CEAS ───────────────────────────────────────────────
export interface TableroAccion {
  n: number;
  tema: string;
  accion: string;
  universo: string;
  modalidad: string;
  responsable: string;
  fechaLimite: string;
  estatus: EstatusTablero;
  observaciones: string;
}

export type EstatusTablero =
  | "Pendiente"
  | "En proceso"
  | "Atendido"
  | "Vencido"
  | "En espera de respuesta";

export type ModalidadTablero =
  | "Generales"
  | "Técnicas"
  | "Telesecundarias"
  | "Las tres modalidades";

// ─── Pendientes ──────────────────────────────────────────────────────────────
export interface Pendiente {
  no: number;
  pendiente: string;
  responsable: string;
  fechaEntrega: string;
  estatus: string;
  accionesPorRealizar: string;
}

// ─── Agenda de Actividades Diarias ───────────────────────────────────────────
export interface AgendaActividad {
  mes: string;
  dia: string;
  tema: string;
  actividad: string;
  lugarReunion: string;
  numeroOficio: string;
  instanciaPrograma: string;
  oficioDigitalizado: string;
  quienAtiende: string;
  tarjetaInformativa: string;
  acuerdos: string;
}

// ─── Google Sheets / Drive config ────────────────────────────────────────────
export interface SheetConfig {
  spreadsheetId: string;
  sheetName: string;
  range: string;
}

export interface DriveConfig {
  tablero: SheetConfig;
  pendientes: SheetConfig;
  agenda: SheetConfig;
}
