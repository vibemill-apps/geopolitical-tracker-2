"use client";

import { metrics, newsItems, timeline } from '@/lib/data';
import StatCard from '@/lib/components/StatCard';
import Timeline from '@/lib/components/Timeline';
import NewsFeed from '@/lib/components/NewsFeed';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Compact header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              US–Iran War Tracker
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Ceasefire Active
            </span>
          </div>
          <span className="text-xs text-slate-500">Last updated: June 15, 2026 11:45 UTC</span>
        </div>
      </div>

      {/* Stat grid */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {metrics.map((m, i) => (
            <StatCard key={i} metric={m} />
          ))}
        </div>

        {/* Secondary sections */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Timeline events={timeline} />
          <NewsFeed items={newsItems} />
        </div>

        {/* Attribution block */}
        <div className="mt-8 p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-500 leading-relaxed">
          <p className="font-semibold text-slate-700 mb-1">Source material from web search</p>
          <p>
            Data based on reporting from NPR, AP, Reuters, CBS, Axios, NBC News, Sky News, Al Jazeera, and Bloomberg. 
            Metrics and timeline incorporate real events up to June 15, 2026. 
            Some labels and trend indicators are editorial for dashboard visualization.
          </p>
        </div>
      </div>
    </main>
  );
}
// hmm
