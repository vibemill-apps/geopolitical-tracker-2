"use client";

import { useState } from 'react';
import { NewsItem } from '../data';

type NewsFeedProps = {
  items: NewsItem[];
};

export default function NewsFeed({ items }: NewsFeedProps) {
  const [sortAsc, setSortAsc] = useState(false);

  const sorted = [...items].sort((a, b) => {
    const timeA = parseInt(a.time);
    const timeB = parseInt(b.time);
    if (isNaN(timeA) || isNaN(timeB)) return 0;
    return sortAsc ? timeA - timeB : timeB - timeA;
  });

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-slate-800">Latest Updates</h3>
        <button
          onClick={() => setSortAsc(!sortAsc)}
          className="text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors"
        >
          Sort {sortAsc ? 'newest' : 'oldest'} ▾
        </button>
      </div>
      <ul className="divide-y divide-slate-200">
        {sorted.map((item, i) => (
          <li key={i} className="py-2 first:pt-0 last:pb-0">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:bg-slate-50 rounded px-1 -mx-1 transition-colors"
            >
              <p className="text-sm font-medium text-slate-800 leading-snug">{item.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {item.source} · {item.time}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
