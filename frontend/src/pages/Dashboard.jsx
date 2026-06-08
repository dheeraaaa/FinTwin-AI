import { useEffect, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import MetricCard from "../components/MetricCard";
import { api } from "../services/api";
import { money, percent } from "../utils/format";

const COLORS = ["#2563eb", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#64748b"];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.dashboard().then(setData).catch((err) => setError(err.message));
  }, []);

  if (error) return <div className="glass-card p-6 text-red-600">{error}</div>;
  if (!data) return <div className="glass-card p-6">Loading your financial twin...</div>;

  return (
    <div className="space-y-6">
      <header className="glass-card overflow-hidden p-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">Digital Twin Dashboard</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="text-4xl font-black text-slate-950">Your financial behavior, modeled and explained.</h2>
            <p className="mt-3 max-w-3xl text-slate-600">
              FinTwin combines current cash flow, goals, debt, and historical transactions to show health, risk, and future savings.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-950 p-6 text-white">
            <p className="text-sm text-slate-300">Financial Health Score</p>
            <p className="mt-2 text-6xl font-black">{data.health.score}</p>
            <p className="mt-2 font-semibold text-blue-200">{data.health.risk_level} Risk</p>
          </div>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Monthly Income" value={money(data.snapshot.income)} helper="From salary and income transactions" />
        <MetricCard label="Monthly Expenses" value={money(data.snapshot.expenses)} helper={`Expense ratio ${percent(data.health.metrics.expense_ratio)}`} tone="amber" />
        <MetricCard label="Monthly Savings" value={money(data.snapshot.monthly_savings)} helper={`Savings rate ${percent(data.health.metrics.savings_rate)}`} tone="green" />
        <MetricCard label="Total Debt" value={money(data.debt_overview.total_debt)} helper={`EMI ${money(data.debt_overview.monthly_emi)}`} tone="slate" />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="glass-card p-6">
          <h3 className="text-xl font-black">Income vs Expense vs Savings</h3>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.cashflow_trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="income" stroke="#2563eb" fill="#dbeafe" />
                <Area type="monotone" dataKey="expense" stroke="#f59e0b" fill="#fef3c7" />
                <Area type="monotone" dataKey="savings" stroke="#14b8a6" fill="#ccfbf1" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-xl font-black">Category-wise Spending</h3>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.category_spending} dataKey="amount" nameKey="category" outerRadius={120} label>
                  {data.category_spending.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card p-6">
          <h3 className="text-xl font-black">Future Savings Prediction</h3>
          <p className="mt-2 text-sm text-slate-500">{data.forecast.explanation}</p>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={Object.entries(data.forecast.predictions).map(([period, amount]) => ({ period: period.replace("_", " "), amount }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#2563eb" radius={[14, 14, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-xl font-black">Explainable AI Recommendations</h3>
          <div className="mt-5 space-y-3">
            {data.recommendations.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold text-slate-950">{item.title}</p>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">{item.impact}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

