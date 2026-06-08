import { BarChart3, BrainCircuit, CreditCard, Goal, LogOut, SlidersHorizontal, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const nav = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "transactions", label: "Transactions", icon: CreditCard },
  { id: "goals", label: "Goals", icon: Goal },
  { id: "simulator", label: "Simulator", icon: SlidersHorizontal }
];

export default function Layout({ page, setPage, children }) {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_34%),linear-gradient(135deg,#f8fafc,#eef2ff)]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/80 bg-white/80 p-6 backdrop-blur xl:block">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-white">
            <BrainCircuit />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-950">FinTwin AI</h1>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">Digital Twin</p>
          </div>
        </div>
        <nav className="mt-10 space-y-2">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                  active ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-slate-950 p-5 text-white">
          <p className="text-sm font-semibold">{user?.name}</p>
          <p className="text-xs text-slate-300">{user?.email}</p>
          <button onClick={logout} className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-200">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>
      <main className="xl:pl-72">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 xl:hidden">
            <h1 className="text-2xl font-black text-slate-950">FinTwin AI</h1>
            <select className="input max-w-56" value={page} onChange={(event) => setPage(event.target.value)}>
              {nav.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}

