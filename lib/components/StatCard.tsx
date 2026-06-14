"use client";

import { Metric } from '../data';

type StatCardProps = {
  metric: Metric;
};

const colorMap: Record<string, string> = {
  emerald: 'from-emerald-500 to-emerald-600',
  amber: 'from-amber-500 to-amber-600',
  red: 'from-red-500 to-red-600',
  blue: 'from-blue-500 to-blue-600',
  slate: 'from-slate-500 to-slate-600',
};

const trendIcon: Record<string, string> = {
  up: '▲',
  down: '▼',
  neutral: '◆',
};

const trendColor: Record<string, string> = {
  up: 'text-emerald-600',
  down: 'text-red-500',
  neutral: 'text-amber-500',
};

export default function StatCard({ metric }: StatCardProps) {
  const gradient = colorMap[metric.color] || 'from-slate-500 to-slate-600';

  return (
    <div className="relative overflow-hidden rounded-xl bg-white shadow-md border border-slate-200 hover:shadow-lg transition-shadow group">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
      <div className="relative p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{metric.label}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-slate-900">{metric.value}</span>
          {metric.unit && (
            <span className="text-sm text-slate-500">{metric.unit}</span>
          )}
          {metric.trend && (
            <span className={`text-lg ml-auto ${trendColor[metric.trend]}`}>
              {trendIcon[metric.trend]}
            </span>
          )}
        </div>
        {metric.detail && (
          <p className="mt-2 text-xs text-slate-600 leading-snug opacity-0 group-hover:opacity-100 transition-opacity">
            {metric.detail}
          </p>
        )}
      </div>
    </div>
  );
}
