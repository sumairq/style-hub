import { TrendingUp } from 'lucide-react';

// Premium stat card. `delta` is optional — positive string for a subtle trend line.
export default function StatCard({
  label,
  value,
  icon: Icon,
  tint = 'bg-ink-900 text-white',
  delta,
}) {
  return (
    <div className="card p-5 hover:shadow-elevated transition-shadow duration-300">
      <div className="flex items-start justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
          {label}
        </div>
        {Icon ? (
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${tint}`}
          >
            <Icon className="w-4 h-4" />
          </div>
        ) : null}
      </div>
      <div className="font-display text-3xl text-ink-900 mt-3 tracking-tightest">
        {value}
      </div>
      {delta && (
        <div className="flex items-center gap-1 text-xs text-emerald-600 mt-2">
          <TrendingUp className="w-3 h-3" />
          <span>{delta}</span>
          <span className="text-ink-400">vs last month</span>
        </div>
      )}
    </div>
  );
}
