import { useState } from "react";
import { BrainCircuit } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const { authenticate } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "dheera@fintwin.ai", password: "dheera@123" });
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      await authenticate(mode, form);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <div className="mb-8 flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-3xl bg-blue-500"><BrainCircuit /></div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-300">FinTwin AI</p>
              <h1 className="text-3xl font-black">Personal Finance Digital Twin</h1>
            </div>
          </div>
          <h2 className="max-w-3xl text-5xl font-black leading-tight">
            Simulate financial decisions before they change your life.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Analyze income, expenses, debt, savings, goals, future cash flow, and explainable recommendations in one recruiter-ready FinTech + DeepTech platform.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Health Score", "What-If AI", "Goal Planner"].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/10 p-5">
                <p className="font-bold">{item}</p>
                <p className="mt-2 text-sm text-slate-300">Explainable, practical, and built without paid APIs.</p>
              </div>
            ))}
          </div>
        </section>
        <form onSubmit={submit} className="rounded-[2rem] bg-white p-8 text-slate-950 shadow-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">{mode === "login" ? "Welcome back" : "Create account"}</p>
          <h3 className="mt-3 text-3xl font-black">{mode === "login" ? "Login to your twin" : "Start your twin"}</h3>
          {mode === "signup" && (
            <input className="input mt-6" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          )}
          <input className="input mt-4" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input mt-4" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</p>}
          <button className="btn-primary mt-6 w-full">{mode === "login" ? "Login" : "Sign up"}</button>
          <button type="button" className="btn-secondary mt-3 w-full" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
            {mode === "login" ? "Need an account?" : "Already have an account?"}
          </button>
          <p className="mt-5 rounded-2xl bg-blue-50 p-4 text-sm text-slate-600">
            Demo credentials: <strong>demo@fintwin.ai</strong> / <strong>password123</strong>
          </p>
        </form>
      </div>
    </div>
  );
}

