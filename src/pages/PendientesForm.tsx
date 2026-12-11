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
import { appendPendienteRow } from "../services/sheetsApi";

const RESPONSABLES_OPCIONES = [
  "MARÍA GABRIELA MONTANTES GONZÁLEZ",
  "MA. ENGRACIA AVALOS TURRUBIATES",
  "MARÍA GABRIELA MONTANTES GONZÁLEZ / MA. ENGRACIA AVALOS TURRUBIATES",
  "MARÍA CONCEPCIÓN MARTÍNEZ GUERRERO",
  "YANIRA HERNÁNDEZ ÁVILA",
  "DULCE MARÍA MEDINA GRIMALDO",
  "LUIS ENRIQUE LAJAS",
  "OTRO RESPONSABLE"
];

const ESTATUS_SUGERIDOS = [
  "PENDIENTE",
  "EN REVISIÓN",
  "REVISIÓN CON LAJAS",
  "REVISIÓN Y ACTUALIZACIÓN DE FT",
  "ELABORADA FALTA REVISIÓN",
  "ATENDIDO / CUMPLIDO"
];

const initialValues = {
  no: "",
  pendiente: "",
  responsable: "",
  fechaEntrega: "",
  estatus: "PENDIENTE",
  acciones: "",
};

export default function PendientesForm() {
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
      await appendPendienteRow(formData);
      setIsSuccess(true);
      toast.success("Pendiente guardado en Google Drive.");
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
        title="Pendiente guardado con éxito"
        message="La tarea se agregó a la lista de pendientes en Google Drive."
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
      title="Control de Pendientes"
      subtitle="Complete los campos para registrar una tarea pendiente"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field 
            label="Número de Pendiente" 
            required
            helper="Consecutivo (Ej. 1, 2, 3...)"
          >
            <input
              type="number"
              min="1"
              required
              placeholder="Ej. 10"
              className={inputCls}
              value={formData.no}
              onChange={handleInputChange("no")}
            />
          </Field>

          <Field 
            label="Fecha de Entrega" 
            required
          >
            <input
              type="date"
              required
              className={inputCls}
              value={formData.fechaEntrega}
              onChange={handleInputChange("fechaEntrega")}
            />
          </Field>

        </div>

        <Field 
          label="Nombre o Asunto del Pendiente" 
          required
          helper="Descripción corta del pendiente (Ej. INFORME DE GOBIERNO, POA 2027...)"
        >
          <input
            type="text"
            required
            placeholder="Escriba el nombre del pendiente..."
            className={inputCls}
            value={formData.pendiente}
            onChange={handleInputChange("pendiente")}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field 
            label="Persona Responsable" 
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

          <Field 
            label="Estatus Actual" 
          >
            <select
              className={selectCls}
              value={formData.estatus}
              onChange={handleInputChange("estatus")}
            >
              {ESTATUS_SUGERIDOS.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </Field>

        </div>

        <Field 
          label="Acciones por Realizar" 
          helper="Detalle de pasos específicos necesarios"
        >
          <textarea
            rows={4}
            placeholder="1. Enviar oficio&#10;2. Confirmar datos con el área..."
            className={textareaCls}
            value={formData.acciones}
            onChange={handleInputChange("acciones")}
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

          <SubmitBtn loading={loading} label="Guardar Pendiente" />
        </div>

      </form>
    </FormCard>
  );
}
