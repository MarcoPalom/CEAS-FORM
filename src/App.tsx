import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { 
  ClipboardList, 
  CheckSquare, 
  Calendar,
  LayoutGrid
} from "lucide-react";
import HomePage from "./pages/HomePage";
import TableroForm from "./pages/TableroForm";
import PendientesForm from "./pages/PendientesForm";
import AgendaForm from "./pages/AgendaForm";
import "./index.css";

const menuItems = [
  { to: "/", label: "Inicio", icon: <LayoutGrid size={18} />, end: true },
  { to: "/tablero", label: "Tablero", icon: <ClipboardList size={18} /> },
  { to: "/pendientes", label: "Pendientes", icon: <CheckSquare size={18} /> },
  { to: "/agenda", label: "Agenda", icon: <Calendar size={18} /> },
];

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
        
        {/* ── Encabezado Compacto y Limpio ── */}
        <header className="bg-[#1e3a5f] text-white shadow-sm sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 sm:py-0 sm:h-14">
            
            {/* Título directo */}
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold text-[#c59b27] border border-white/20 text-sm">
                ED
              </div>
              <div>
                <span className="font-bold text-base tracking-tight block leading-tight">
                  Dirección de Educación Secundaria
                </span>
                <span className="text-[11px] text-blue-200 block sm:inline">
                  Control de Formularios CEAS
                </span>
              </div>
            </Link>

            {/* Navegación en la misma barra */}
            <nav className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
              {menuItems.map(({ to, label, icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? "bg-white text-[#1e3a5f] shadow-xs"
                        : "text-blue-100 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  {icon}
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>

          </div>
        </header>

        {/* ── Contenido Principal ── */}
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-5 sm:py-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tablero" element={<TableroForm />} />
            <Route path="/pendientes" element={<PendientesForm />} />
            <Route path="/agenda" element={<AgendaForm />} />
          </Routes>
        </main>

        {/* ── Pie de Página Mínimo ── */}
        <footer className="bg-white border-t border-slate-200 py-3 text-center text-xs text-slate-500">
          Dirección de Educación Secundaria · Sistema de Captura CEAS
        </footer>

        {/* Notificaciones */}
        <Toaster 
          position="top-right" 
          toastOptions={{
            duration: 4000,
            style: {
              background: '#0f172a',
              color: '#ffffff',
              borderRadius: '8px',
              fontSize: '14px',
              padding: '12px 16px'
            }
          }}
        />
      </div>
    </BrowserRouter>
  );
}
