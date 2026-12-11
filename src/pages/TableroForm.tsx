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
import { appendTableroRow } from "../services/sheetsApi";

const ESTATUS_OPCIONES = [
  "Pendiente", 
  "En proceso", 
  "Atendido", 
  "Vencido", 
  "En espera de respuesta"
];

const MODALIDADES_OPCIONES = [
  "Generales", 
  "Técnicas", 
  "Telesecundarias", 
  "Las tres modalidades"
];

const RESPONSABLES_OPCIONES = [
  "Dulce María Medina Grimaldo",
  "María Concepción Martínez Guerrero",
  "María Gabriela Montantes González",
  "Ma. Engracia Avalos Turrubiates",
  "Yanira Hernández Álvarez",
  "Luis Enrique Lajas",
  "Dirección de Educación Secundaria",
  "Subjefatura Técnico-Pedagógica",
  "Planeación",
  "Evaluación",
  "Programas",
  "Control Escolar",
  "Administración",
  "Formación Continua",
  "Otro responsable"
];

const initialValues = {
  n: "",
  tema: "",
  accion: "",
  universo: "",
  modalidad: "Generales",
  responsable: "",
  fechaLimite: "",
  estatus: "Pendiente",
  observaciones: "",
};

export default function TableroForm() {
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
      await appendTableroRow(formData);
      setIsSuccess(true);
      toast.success("Registro guardado en Google Drive.");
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
        title="Registro guardado con éxito"
        message="La acción se agregó al Tablero en la hoja de Google Drive."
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
      title="Tablero de Acciones"
      subtitle="Complete los campos para registrar una indicación o avance por modalidad"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          
          <Field 
            label="Número de Registro" 
            required
            helper="Número consecutivo (Ej. 1, 2, 3...)"
          >
            <input
              type="number"
              min="1"
              required
              placeholder="Ej. 1"
              className={inputCls}
              value={formData.n}
              onChange={handleInputChange("n")}
            />
          </Field>

          <Field 
            label="Tema o Programa" 
            required
            helper="Nombre del asunto (Ej. EIA, SOFIA XT, Emociones...)"
          >
            <input
              type="text"
              required
              placeholder="Escriba el tema"
              className={inputCls}
              value={formData.tema}
              onChange={handleInputChange("tema")}
            />
          </Field>

        </div>

        <Field 
          label="Acción o Compromiso" 
          required
          helper="Describa la indicación o acción a realizar"
        >
          <textarea
            required
            rows={3}
            placeholder="Describa la acción a realizar..."
            className={textareaCls}
            value={formData.accion}
            onChange={handleInputChange("accion")}
          />
        </Field>

        <Field 
          label="Universo (Escuelas Participantes)" 
          helper="Detalle de escuelas o zonas que participan"
        >
          <textarea
            rows={2}
            placeholder="Ejemplo: 95 escuelas (37 Generales, 28 Técnicas, 30 Telesecundarias)"
            className={textareaCls}
            value={formData.universo}
            onChange={handleInputChange("universo")}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field 
            label="Modalidad que Atiende" 
            required
          >
            <select
              required
              className={selectCls}
              value={formData.modalidad}
              onChange={handleInputChange("modalidad")}
            >
              {MODALIDADES_OPCIONES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </Field>

          <Field 
            label="Responsable / Enlace" 
            required
          >
            <select
              required
              className={selectCls}
              value={formData.responsable}
              onChange={handleInputChange("responsable")}
            >
              <option value="">-- Seleccionar responsable --</option>
              {RESPONSABLES_OPCIONES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </Field>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field 
            label="Fecha Límite" 
          >
            <input
              type="date"
              className={inputCls}
              value={formData.fechaLimite}
              onChange={handleInputChange("fechaLimite")}
            />
          </Field>

          <Field 
            label="Estatus" 
            required
          >
            <select
              required
              className={selectCls}
              value={formData.estatus}
              onChange={handleInputChange("estatus")}
            >
              {ESTATUS_OPCIONES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </Field>

        </div>

        <Field 
          label="Observaciones o Enlace de Evidencias" 
          helper="Avances, notas o enlace de Google Drive"
        >
          <textarea
            rows={3}
            placeholder="Escriba observaciones o pegue el enlace de Drive..."
            className={textareaCls}
            value={formData.observaciones}
            onChange={handleInputChange("observaciones")}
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

          <SubmitBtn loading={loading} label="Guardar Registro" />
        </div>

      </form>
    </FormCard>
  );
}
