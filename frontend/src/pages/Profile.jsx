import { useEffect, useState } from "react";
import { api } from "../services/api";

const fields = [
  ["monthly_income", "Monthly Income"],
  ["monthly_expenses", "Monthly Expenses"],
  ["savings", "Current Savings"],
  ["emergency_fund", "Emergency Fund"],
  ["loans_debt", "Loans / Debt"],
  ["investments", "Investments"]
];

export default function Profile() {
  const [form, setForm] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.profile().then(setForm);
  }, []);

  async function submit(event) {
    event.preventDefault();
    const payload = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, fields.some(([name]) => name === key) ? Number(value) : value]));
    const updated = await api.updateProfile(payload);
    setForm(updated);
    setMessage("Financial profile updated. Your twin will use these values in future simulations.");
  }

  if (!form) return <div className="glass-card p-6">Loading profile...</div>;

  return (
    <div className="glass-card p-8">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Financial Profile</p>
      <h2 className="mt-3 text-3xl font-black text-slate-950">Teach your twin your baseline finances.</h2>
      <form onSubmit={submit} className="mt-8 grid gap-5 lg:grid-cols-2">
        {fields.map(([name, label]) => (
          <label key={name} className="space-y-2">
            <span className="text-sm font-semibold text-slate-600">{label}</span>
            <input className="input" type="number" value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
          </label>
        ))}
        <label className="space-y-2 lg:col-span-2">
          <span className="text-sm font-semibold text-slate-600">Financial Goals Summary</span>
          <textarea className="input min-h-32" value={form.financial_goals} onChange={(e) => setForm({ ...form, financial_goals: e.target.value })} />
        </label>
        <div className="lg:col-span-2">
          <button className="btn-primary">Save Profile</button>
          {message && <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{message}</p>}
        </div>
      </form>
    </div>
  );
}

