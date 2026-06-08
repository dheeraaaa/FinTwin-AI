import { useState } from "react";
import { api } from "../services/api";
import { money } from "../utils/format";

const labels = {
  buying_car: "Buying a car",
  taking_loan: "Taking a loan",
  increase_savings: "Increasing monthly savings",
  reduce_expenses: "Reducing expenses",
  increase_investments: "Increasing investments"
};

export default function Simulator() {
  const [form, setForm] = useState({ scenario: "buying_car", amount: 300000, months: 36 });
  const [result, setResult] = useState(null);

  async function submit(event) {
    event.preventDefault();
    setResult(await api.simulate({ ...form, amount: Number(form.amount), months: Number(form.months) }));
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <form onSubmit={submit} className="glass-card p-6">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">What-If Simulator</p>
        <h2 className="mt-3 text-3xl font-black">Preview decisions before committing.</h2>
        <select className="input mt-6" value={form.scenario} onChange={(e) => setForm({ ...form, scenario: e.target.value })}>
          {Object.entries(labels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <input className="input mt-4" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        <input className="input mt-4" type="number" value={form.months} onChange={(e) => setForm({ ...form, months: e.target.value })} />
        <button className="btn-primary mt-5 w-full">Run Simulation</button>
      </form>
      <section className="glass-card p-6">
        <h3 className="text-xl font-black">Simulation Output</h3>
        {!result ? (
          <p className="mt-4 text-slate-500">Choose a scenario to see new monthly savings, score impact, goal effect, and risk explanation.</p>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-950 p-5 text-white">
                <p className="text-sm text-slate-300">Baseline</p>
                <p className="text-3xl font-black">{result.baseline_score}</p>
              </div>
              <div className="rounded-3xl bg-blue-600 p-5 text-white">
                <p className="text-sm text-blue-100">Simulated</p>
                <p className="text-3xl font-black">{result.simulated_score}</p>
              </div>
              <div className="rounded-3xl bg-emerald-600 p-5 text-white">
                <p className="text-sm text-emerald-100">Savings</p>
                <p className="text-2xl font-black">{money(result.new_monthly_savings)}</p>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="font-bold">Health impact: {result.health_impact >= 0 ? "+" : ""}{result.health_impact} points</p>
              <p className="mt-2 text-slate-600">{result.risk_explanation}</p>
              <p className="mt-2 text-slate-600">{result.goal_effect}</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

