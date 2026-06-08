import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { api } from "../services/api";
import { money } from "../utils/format";

const initial = { type: "expense", amount: "", category: "", date: new Date().toISOString().slice(0, 10), notes: "" };

export default function Transactions() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initial);

  async function load() {
    setItems(await api.transactions());
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(event) {
    event.preventDefault();
    await api.createTransaction({ ...form, amount: Number(form.amount) });
    setForm(initial);
    await load();
  }

  async function remove(id) {
    await api.deleteTransaction(id);
    await load();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <form onSubmit={submit} className="glass-card p-6">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Transactions</p>
        <h2 className="mt-3 text-3xl font-black">Add financial behavior</h2>
        <select className="input mt-6" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
          <option value="investment">Investment</option>
          <option value="loan_emi">Loan EMI</option>
        </select>
        <input className="input mt-4" type="number" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        <input className="input mt-4" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input className="input mt-4" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <textarea className="input mt-4 min-h-28" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button className="btn-primary mt-5 w-full">Add Transaction</button>
      </form>
      <section className="glass-card p-6">
        <h3 className="text-xl font-black">Recent Activity</h3>
        <div className="mt-5 overflow-hidden rounded-3xl border border-slate-100">
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-slate-100 bg-white p-4 last:border-b-0">
              <div>
                <p className="font-bold text-slate-950">{item.category}</p>
                <p className="text-sm text-slate-500">{item.type.replace("_", " ")} • {item.date} • {item.notes}</p>
              </div>
              <p className="font-black">{money(item.amount)}</p>
              <button onClick={() => remove(item.id)} className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-red-600">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {!items.length && <p className="p-6 text-slate-500">No transactions yet.</p>}
        </div>
      </section>
    </div>
  );
}

