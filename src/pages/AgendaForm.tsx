import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { RotateCcw } from "lucide-react";
import { 
  Field, 
  inputCls, 
  selectCls, 
  textareaCls, 
  FormCard, 
  SubmitBtn,
  SuccessScreen
} from "../components/FormElements";
import { appendAgendaRow } from "../services/sheetsApi";

const MESES_OPCIONES = [
  "ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO",
  "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"
];

const QUIEN_ATIENDE_OPCIONES = [
  "MARIA GABRIELA MONTANTES GONZÁLEZ",
  "MA. ENGRACIA ÁVALOS TURRUBIATES",
  "MARÍA CONCEPCIÓN MARTÍNEZ GUERRERO",
  "YANIRA HERNÁNDEZ ÁLVAREZ",
  "MARIA GABRIELA MONTANTES GONZÁLEZ / YANIRA HERNÁNDEZ ÁLVAREZ",
  "DULCE MARÍA MEDINA GRIMALDO",
  "LUIS ENRIQUE LAJAS",
  "DIRECCIÓN DE SECUNDARIAS (CEAS)",
  "OTRO ENLACE"
];

const initialValues = {
  mes: "NOVIEMBRE",
  dia: "",
  tema: "",
  actividad: "",
  lugar: "",
  oficio: "",
  instancia: "",
  oficioDigitalizado: "",
  quienAtiende: "",
  tarjeta: "",
  acuerdos: "",
};

export default function AgendaForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ ...initialValues });
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (key: keyof typeof initialValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleReset = () => {
    if (window.confirm("¿Desea limpiar los campos del formulario?")) {
      setFormData({ ...initialValues });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await appendAgendaRow(formData);
      setIsSuccess(true);
      toast.success("Actividad guardada en Google Drive.");
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Error al guardar";
      toast.error(`Atención: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <SuccessScreen
        title="Actividad guardada con éxito"
        message="La reunión o evento se agregó a la Agenda en Google Drive."
        onNew={() => {
          setFormData({ ...initialValues });
          setIsSuccess(false);
        }}
        onHome={() => navigate("/")}
      />
    );
  }

  return (
    <FormCard
      title="Agenda de Actividades"
      subtitle="Complete los campos para registrar una reunión, comisión o evento institucional"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field 
            label="Mes" 
            required
          >
            <select
              required
              className={selectCls}
              value={formData.mes}
              onChange={handleInputChange("mes")}
            >
              {MESES_OPCIONES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </Field>

          <Field 
            label="Día del Mes" 
            required
            helper="Día o rango (Ej. 28 o 9 al 11)"
          >
            <input
              type="text"
              required
              placeholder="Ej. 28"
              className={inputCls}
              value={formData.dia}
              onChange={handleInputChange("dia")}
            />
          </Field>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field 
            label="Tema o Asunto" 
            helper="Ej. BECA RITA CETINA, PAF, SENTIMIENTO JUARISTA..."
          >
            <input
              type="text"
              placeholder="Nombre del tema o programa"
              className={inputCls}
              value={formData.tema}
              onChange={handleInputChange("tema")}
            />
          </Field>

          <Field 
            label="Lugar o Sede" 
            required
            helper="Virtual (Zoom / Meet) o sede física"
          >
            <input
              type="text"
              required
              placeholder="Ej. Virtual / Sala de juntas SET"
              className={inputCls}
              value={formData.lugar}
              onChange={handleInputChange("lugar")}
            />
          </Field>

        </div>

        <Field 
          label="Descripción de la Actividad" 
          required
          helper="Objetivo y desarrollo de la actividad"
        >
          <textarea
            required
            rows={3}
            placeholder="Describa la actividad realizada..."
            className={textareaCls}
            value={formData.actividad}
            onChange={handleInputChange("actividad")}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field 
            label="Persona que Atiende" 
            required
          >
            <select
              required
              className={selectCls}
              value={formData.quienAtiende}
              onChange={handleInputChange("quienAtiende")}
            >
              <option value="">-- Seleccionar quién atiende --</option>
              {QUIEN_ATIENDE_OPCIONES.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </Field>

          <Field 
            label="Número de Oficio" 
            helper="Ej. SET/SEB/2230/2026 o Sin Oficio"
          >
            <input
              type="text"
              placeholder="Número de oficio"
              className={inputCls}
              value={formData.oficio}
              onChange={handleInputChange("oficio")}
            />
          </Field>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field 
            label="Instancia Convocante" 
            helper="Área o dependencia que convoca"
          >
            <input
              type="text"
              placeholder="Ej. SUBSECRETARÍA DE EDUCACIÓN BÁSICA"
              className={inputCls}
              value={formData.instancia}
              onChange={handleInputChange("instancia")}
            />
          </Field>

          <Field 
            label="Enlace del Oficio en Drive (Opcional)" 
            helper="URL del documento en Google Drive"
          >
            <input
              type="url"
              placeholder="https://drive.google.com/file/d/..."
              className={inputCls}
              value={formData.oficioDigitalizado}
              onChange={handleInputChange("oficioDigitalizado")}
            />
          </Field>

        </div>

        <Field 
          label="Acuerdos Alcanzados" 
          helper="Compromisos o resolutivos"
        >
          <textarea
            rows={3}
            placeholder="1. Primer acuerdo...&#10;2. Segundo acuerdo..."
            className={textareaCls}
            value={formData.acuerdos}
            onChange={handleInputChange("acuerdos")}
          />
        </Field>

        {/* Botones de acción */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw size={14} />
            Limpiar campos
          </button>

          <SubmitBtn loading={loading} label="Guardar Actividad" />
        </div>

      </form>
    </FormCard>
  );
}
