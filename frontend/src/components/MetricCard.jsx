export default function MetricCard({ label, value, helper, tone = "blue" }) {
  const tones = {
    blue: "from-blue-500 to-indigo-600",
    green: "from-emerald-500 to-teal-600",
    amber: "from-amber-500 to-orange-600",
    slate: "from-slate-700 to-slate-900"
  };
  return (
    <div className="glass-card p-5">
      <div className={`mb-4 h-2 w-16 rounded-full bg-gradient-to-r ${tones[tone]}`} />
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
      {helper && <p className="mt-2 text-sm text-slate-500">{helper}</p>}
    </div>
  );
}

