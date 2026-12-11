/**
 * ─────────────────────────────────────────────────────────────────────────────
 * SERVICIO DE CONEXIÓN A GOOGLE SHEETS / DRIVE
 * ─────────────────────────────────────────────────────────────────────────────
 * Soporta dos métodos:
 * 1. MÉTODO RECOMENDADO: Google Apps Script Web App (URL única, permisos del dueño).
 * 2. MÉTODO ALTERNATIVO: Google Sheets API v4 directa con API Key.
 */

// URL de la Web App generada en Google Apps Script
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || "";

// Configuración alternativa por Google Cloud API Key
export const SHEET_IDS = {
  tablero: import.meta.env.VITE_TABLERO_SHEET_ID || "",
  pendientes: import.meta.env.VITE_PENDIENTES_SHEET_ID || "",
  agenda: import.meta.env.VITE_AGENDA_SHEET_ID || "",
};
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || "";

/**
 * Enviar datos a Google Apps Script Web App
 */
async function sendViaAppsScript(tipo: "tablero" | "pendientes" | "agenda", datos: Record<string, unknown>): Promise<void> {
  if (!APPS_SCRIPT_URL) {
    throw new Error(
      "No se ha configurado la variable VITE_APPS_SCRIPT_URL en el archivo .env.\n" +
      "Por favor revise las instrucciones del manual para colocar el enlace de la Web App."
    );
  }

  // Se utiliza text/plain para evitar bloqueos de CORS preflight en navegadores
  const response = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify({
      tipo: tipo,
      datos: datos,
    }),
  });

  if (!response.ok) {
    throw new Error(`Error en el servidor de Google (${response.status}): ${response.statusText}`);
  }

  const result = await response.json();
  if (result.status === "error") {
    throw new Error(result.message || "Error devuelto por Google Apps Script");
  }
}

/**
 * Fallback: Enviar vía Google Sheets API v4 tradicional
 */
async function sendViaGoogleApi(spreadsheetId: string, range: string, values: (string | number | null)[][]): Promise<void> {
  if (!GOOGLE_API_KEY) {
    throw new Error("No hay API Key ni URL de Apps Script configuradas en el archivo .env.");
  }

  const base = "https://sheets.googleapis.com/v4/spreadsheets";
  const url = `${base}/${spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS&key=${GOOGLE_API_KEY}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ values }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err?.error?.message || "Error al escribir en Google Sheets");
  }
}

// ─── 1. TABLERO DE ACCIONES CEAS ─────────────────────────────────────────────
export async function appendTableroRow(data: {
  n: string;
  tema: string;
  accion: string;
  universo: string;
  modalidad: string;
  responsable: string;
  fechaLimite: string;
  estatus: string;
  observaciones: string;
}): Promise<void> {
  // Si tenemos configurado Apps Script (Método del dueño de las hojas), usamos Apps Script
  if (APPS_SCRIPT_URL) {
    await sendViaAppsScript("tablero", data);
    return;
  }

  // Si no, fallback a Google Sheets API v4 directa
  await sendViaGoogleApi(SHEET_IDS.tablero, "'Seguimiento general'!A:I", [
    [
      data.n,
      data.tema,
      data.accion,
      data.universo,
      data.modalidad,
      data.responsable,
      data.fechaLimite,
      data.estatus,
      data.observaciones,
    ],
  ]);
}

// ─── 2. PENDIENTES ───────────────────────────────────────────────────────────
export async function appendPendienteRow(data: {
  no: string;
  pendiente: string;
  responsable: string;
  fechaEntrega: string;
  estatus: string;
  acciones: string;
}): Promise<void> {
  if (APPS_SCRIPT_URL) {
    await sendViaAppsScript("pendientes", data);
    return;
  }

  await sendViaGoogleApi(SHEET_IDS.pendientes, "Hoja1!A:F", [
    [
      data.no,
      data.pendiente,
      data.responsable,
      data.fechaEntrega,
      data.estatus,
      data.acciones,
    ],
  ]);
}

// ─── 3. AGENDA DE ACTIVIDADES DIARIAS ────────────────────────────────────────
export async function appendAgendaRow(data: {
  mes: string;
  dia: string;
  tema: string;
  actividad: string;
  lugar: string;
  oficio: string;
  instancia: string;
  oficioDigitalizado: string;
  quienAtiende: string;
  tarjeta: string;
  acuerdos: string;
}): Promise<void> {
  if (APPS_SCRIPT_URL) {
    await sendViaAppsScript("agenda", data);
    return;
  }

  await sendViaGoogleApi(SHEET_IDS.agenda, "Hoja1!B:L", [
    [
      data.mes,
      data.dia,
      data.tema,
      data.actividad,
      data.lugar,
      data.oficio,
      data.instancia,
      data.oficioDigitalizado,
      data.quienAtiende,
      data.tarjeta,
      data.acuerdos,
    ],
  ]);
}
