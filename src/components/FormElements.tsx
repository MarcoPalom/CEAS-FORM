import React, { type ReactNode } from "react";
import { CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";

/* ─── Campo de Formulario Claro y Accesible ─────────────────────────────── */
interface FieldProps {
  label: string;
  helper?: string;
  required?: boolean;
  children: ReactNode;
}

export function Field({ label, helper, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-bold text-slate-800 flex items-center justify-between">
        <span>{label}</span>
        {required ? (
          <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
            Obligatorio
          </span>
        ) : (
          <span className="text-[11px] font-normal text-slate-400">
            (Opcional)
          </span>
        )}
      </label>
      {helper && (
        <p className="text-xs text-slate-500 leading-snug">
          {helper}
        </p>
      )}
      <div>{children}</div>
    </div>
  );
}

/* ─── Estilos de Controles de Entrada ───────────────────────────────────── */
export const inputCls =
  "w-full rounded-lg border-2 border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 shadow-xs " +
  "placeholder:text-slate-400 " +
  "focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/15 " +
  "transition-all duration-150";

export const selectCls =
  inputCls +
  " cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2218%22%20height%3D%2218%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%231e3a5f%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_14px_center] bg-no-repeat pr-10 font-medium";

export const textareaCls =
  inputCls + " resize-y min-h-[95px] leading-relaxed";

/* ─── Tarjeta de Formulario Compacta y Clara ────────────────────────────── */
export function FormCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
      <div className="bg-[#1e3a5f] text-white px-5 py-4 border-b-2 border-[#c59b27]">
        <h2 className="text-lg font-bold tracking-tight">
          {title}
        </h2>
        <p className="text-xs text-blue-100 mt-0.5">
          {subtitle}
        </p>
      </div>

      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

/* ─── Botón Principal de Envío ───────────────────────────────────────────── */
export function SubmitBtn({
  loading,
  label = "Guardar en Google Drive",
}: {
  loading: boolean;
  label?: string;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={
        "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-sm text-white shadow-xs " +
        "bg-[#1e3a5f] hover:bg-[#152a45] active:bg-[#0e1d30] " +
        "focus:outline-none focus:ring-2 focus:ring-blue-400 " +
        "disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
      }
    >
      {loading ? (
        <>
          <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
          <span>Guardando...</span>
        </>
      ) : (
        <>
          <CheckCircle2 size={18} className="text-[#c59b27]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

/* ─── Pantalla de Éxito Neutra y Limpia ───────────────────────────────────── */
export function SuccessScreen({
  title = "Registro guardado con éxito",
  message = "La información se agregó correctamente en la hoja de Google Drive.",
  onNew,
  onHome,
}: {
  title?: string;
  message?: string;
  onNew: () => void;
  onHome: () => void;
}) {
  return (
    <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-6 sm:p-8 text-center my-4 space-y-4">
      <div className="w-14 h-14 rounded-full bg-emerald-600 text-white mx-auto flex items-center justify-center shadow-xs">
        <CheckCircle2 size={32} />
      </div>

      <div className="max-w-md mx-auto space-y-1">
        <h3 className="text-xl font-bold text-emerald-900">{title}</h3>
        <p className="text-sm text-emerald-800 leading-relaxed">{message}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onNew}
          className="w-full sm:w-auto px-5 py-2.5 rounded-lg font-bold text-sm bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw size={16} />
          Capturar otro registro
        </button>

        <button
          type="button"
          onClick={onHome}
          className="w-full sm:w-auto px-5 py-2.5 rounded-lg font-bold text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          Volver al Inicio
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
