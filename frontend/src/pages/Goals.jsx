import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { api } from "../services/api";
import { money } from "../utils/format";

const initial = { name: "Buy Laptop", target_amount: "", current_amount: "", target_date: "2026-12-31", priority: "medium" };

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState(initial);

  async function load() {
    setGoals(await api.goals());
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(event) {
    event.preventDefault();
    await api.createGoal({ ...form, target_amount: Number(form.target_amount), current_amount: Number(form.current_amount) });
    setForm(initial);
    await load();
  }

  async function remove(id) {
    await api.deleteGoal(id);
    await load();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="glass-card grid gap-4 p-6 lg:grid-cols-5">
        <div className="lg:col-span-5">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Goal Planner</p>
          <h2 className="mt-3 text-3xl font-black">Plan goals with monthly savings clarity.</h2>
        </div>
        <input className="input" placeholder="Goal name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" type="number" placeholder="Target amount" value={form.target_amount} onChange={(e) => setForm({ ...form, target_amount: e.target.value })} />
        <input className="input" type="number" placeholder="Current amount" value={form.current_amount} onChange={(e) => setForm({ ...form, current_amount: e.target.value })} />
        <input className="input" type="date" value={form.target_date} onChange={(e) => setForm({ ...form, target_date: e.target.value })} />
        <button className="btn-primary">Create Goal</button>
      </form>

      <section className="grid gap-5 lg:grid-cols-3">
        {goals.map((goal) => (
          <article key={goal.id} className="glass-card p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">{goal.priority} priority</p>
                <h3 className="mt-2 text-xl font-black">{goal.name}</h3>
              </div>
              <button onClick={() => remove(goal.id)} className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={18} /></button>
            </div>
            <div className="mt-5 h-3 rounded-full bg-slate-100">
              <div className="h-3 rounded-full bg-blue-600" style={{ width: `${goal.progress_percentage}%` }} />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-600">{goal.progress_percentage}% complete • {goal.status}</p>
            <div className="mt-5 space-y-2 text-sm text-slate-600">
              <p>Target: <strong>{money(goal.target_amount)}</strong></p>
              <p>Saved: <strong>{money(goal.current_amount)}</strong></p>
              <p>Required monthly savings: <strong>{money(goal.required_monthly_savings)}</strong></p>
              <p>Months remaining: <strong>{goal.months_remaining}</strong></p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

