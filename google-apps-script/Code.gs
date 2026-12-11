/**
 * =========================================================================
 * GOOGLE APPS SCRIPT - API DE CAPTURA CEAS (DIRECCIÓN DE SECUNDARIAS)
 * =========================================================================
 * 
 * Este script se coloca en la cuenta de Google del DUEÑO de las hojas.
 * Funciona como una Aplicación Web ("Web App").
 * 
 * VENTAJAS:
 * 1. El dueño solo autoriza el script UNA SOLA VEZ.
 * 2. Las maestras NO necesitan iniciar sesión ni tener permisos en el Drive.
 * 3. El script escribe directamente usando los IDs de cada hoja.
 */

// ─── 1. COLOQUE AQUÍ LOS IDs DE SUS TRES HOJAS DE GOOGLE DRIVE ─────────────
// (Los IDs son los caracteres largos que aparecen en el enlace de cada hoja)
var IDS_HOJAS = {
  tablero:    "COLOCAR_AQUI_ID_DE_TABLERO_ACCIONES", 
  pendientes: "COLOCAR_AQUI_ID_DE_PENDIENTES", 
  agenda:     "COLOCAR_AQUI_ID_DE_AGENDA_DIARIA"
};

/**
 * Función principal que recibe los datos desde la página web (POST)
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return respuestaJson({ status: "error", message: "No se recibieron datos en la petición." });
    }

    var payload = JSON.parse(e.postData.contents);
    var tipo = payload.tipo; // "tablero" | "pendientes" | "agenda"
    var datos = payload.datos;

    if (!tipo || !datos) {
      return respuestaJson({ status: "error", message: "Faltan parámetros 'tipo' o 'datos'." });
    }

    // ── 1. REGISTRAR EN TABLERO DE ACCIONES CEAS ──
    if (tipo === "tablero") {
      var sheetTablero = SpreadsheetApp.openById(IDS_HOJAS.tablero).getSheetByName("Seguimiento general");
      if (!sheetTablero) {
        // Si no encuentra la pestaña por nombre, usa la primera
        sheetTablero = SpreadsheetApp.openById(IDS_HOJAS.tablero).getSheets()[0];
      }

      sheetTablero.appendRow([
        datos.n || "",
        datos.tema || "",
        datos.accion || "",
        datos.universo || "",
        datos.modalidad || "",
        datos.responsable || "",
        datos.fechaLimite || "",
        datos.estatus || "",
        datos.observaciones || ""
      ]);

      return respuestaJson({ status: "success", message: "Acción guardada correctamente en Tablero CEAS." });
    }

    // ── 2. REGISTRAR EN PENDIENTES ──
    if (tipo === "pendientes") {
      var sheetPendientes = SpreadsheetApp.openById(IDS_HOJAS.pendientes).getSheetByName("Hoja1");
      if (!sheetPendientes) {
        sheetPendientes = SpreadsheetApp.openById(IDS_HOJAS.pendientes).getSheets()[0];
      }

      sheetPendientes.appendRow([
        datos.no || "",
        datos.pendiente || "",
        datos.responsable || "",
        datos.fechaEntrega || "",
        datos.estatus || "",
        datos.acciones || ""
      ]);

      return respuestaJson({ status: "success", message: "Pendiente guardado correctamente en la hoja." });
    }

    // ── 3. REGISTRAR EN AGENDA DE ACTIVIDADES DIARIAS ──
    if (tipo === "agenda") {
      var sheetAgenda = SpreadsheetApp.openById(IDS_HOJAS.agenda).getSheetByName("Hoja1");
      if (!sheetAgenda) {
        sheetAgenda = SpreadsheetApp.openById(IDS_HOJAS.agenda).getSheets()[0];
      }

      // La columna A en el formato original está vacía, iniciamos en B
      sheetAgenda.appendRow([
        "", // Columna A (Margen en blanco)
        datos.mes || "",
        datos.dia || "",
        datos.tema || "",
        datos.actividad || "",
        datos.lugar || "",
        datos.oficio || "",
        datos.instancia || "",
        datos.oficioDigitalizado || "",
        datos.quienAtiende || "",
        datos.tarjeta || "",
        datos.acuerdos || ""
      ]);

      return respuestaJson({ status: "success", message: "Actividad guardada correctamente en la Agenda." });
    }

    return respuestaJson({ status: "error", message: "Tipo de formulario no reconocido: " + tipo });

  } catch (error) {
    return respuestaJson({ status: "error", message: error.toString() });
  }
}

/**
 * Función auxiliar para responder en formato JSON compatible con navegadores
 */
function respuestaJson(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Función GET para verificar que el script está vivo desde el navegador
 */
function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ 
      status: "online", 
      sistema: "CEAS - Dirección de Educación Secundaria (Tamaulipas)",
      fecha: new Date().toISOString()
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
