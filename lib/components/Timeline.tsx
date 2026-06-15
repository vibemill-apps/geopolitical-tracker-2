"use client";

import { TimelineEvent } from '../data';

type TimelineProps = {
  events: TimelineEvent[];
};

export default function Timeline({ events }: TimelineProps) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4">
      <h3 className="text-lg font-bold text-slate-800 mb-3">Timeline</h3>
      <div className="space-y-0">
        {events.map((event, i) => (
          <div key={i} className="flex gap-3 pb-4 last:pb-0">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 ring-2 ring-blue-200" />
              {i < events.length - 1 && (
                <div className="w-0.5 flex-1 bg-blue-200" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-blue-700 uppercase tracking-wide">{event.date}</p>
              <p className="text-sm text-slate-700 mt-1">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
