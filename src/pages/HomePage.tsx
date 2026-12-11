import { Link } from "react-router-dom";
import { 
  ClipboardList, 
  CheckSquare, 
  Calendar, 
  ArrowRight
} from "lucide-react";

const options = [
  {
    to: "/tablero",
    title: "Tablero de Acciones",
    subtitle: "Generales, Técnicas y Telesecundarias",
    desc: "Registro de compromisos, escuelas participantes, temas prioritarios y seguimiento de estatus.",
    color: "border-t-4 border-t-blue-700",
    btnColor: "bg-blue-700 hover:bg-blue-800",
    icon: <ClipboardList size={28} className="text-blue-700" />,
  },
  {
    to: "/pendientes",
    title: "Tareas y Pendientes",
    subtitle: "Compromisos y fechas de entrega",
    desc: "Registro de actividades pendientes, persona responsable, fecha límite y avance.",
    color: "border-t-4 border-t-amber-600",
    btnColor: "bg-amber-600 hover:bg-amber-700",
    icon: <CheckSquare size={28} className="text-amber-600" />,
  },
  {
    to: "/agenda",
    title: "Agenda de Actividades",
    subtitle: "Reuniones diarias y acuerdos",
    desc: "Registro de reuniones presenciales o virtuales, número de oficio, asistencia y acuerdos.",
    color: "border-t-4 border-t-emerald-700",
    btnColor: "bg-emerald-700 hover:bg-emerald-800",
    icon: <Calendar size={28} className="text-emerald-700" />,
  },
];

export default function HomePage() {
  return (
    <div className="space-y-5">
      
      {/* ── Encabezado sutil sin carteles invasivos ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-200 pb-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Formularios de Registro
          </h2>
          <p className="text-sm text-slate-500">
            Seleccione el formulario que desea completar. Los datos se envían directamente a Google Drive.
          </p>
        </div>
      </div>

      {/* ── Las 3 Tarjetas Directas y Visibles Inmediatamente ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {options.map((opt) => (
          <div
            key={opt.to}
            className={`bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow p-5 flex flex-col justify-between ${opt.color}`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                  {opt.icon}
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                {opt.title}
              </h3>
              <p className="text-xs font-semibold text-slate-500 mb-2">
                {opt.subtitle}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {opt.desc}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100">
              <Link
                to={opt.to}
                className={`w-full py-2.5 px-4 rounded-lg font-bold text-white text-sm shadow-xs flex items-center justify-center gap-2 transition-colors ${opt.btnColor}`}
              >
                <span>Abrir formulario</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
