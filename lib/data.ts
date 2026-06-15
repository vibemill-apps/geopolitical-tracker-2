export interface Metric {
  label: string;
  value: string;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  color: 'emerald' | 'amber' | 'red' | 'blue' | 'slate';
  detail?: string;
}

export interface NewsItem {
  title: string;
  source: string;
  url: string;
  time: string;
}

export interface TimelineEvent {
  date: string;
  description: string;
}

export const metrics: Metric[] = [
  {
    label: 'Conflict Duration',
    value: '107',
    unit: 'days',
    trend: 'down',
    color: 'emerald',
    detail: 'Ceasefire began June 15, 2026 after 15+ weeks of hostilities.',
  },
  {
    label: 'Oil Price (Brent)',
    value: '$72.40',
    unit: '/bbl',
    trend: 'down',
    color: 'blue',
    detail: 'Down 18% since deal announcement. Strait reopening expected to stabilize prices.',
  },
  {
    label: 'Blockaded Vessels',
    value: '47',
    unit: 'ships',
    trend: 'up',
    color: 'amber',
    detail: 'Tankers and cargo ships waiting to transit Hormuz. Clearance operations underway.',
  },
  {
    label: 'Deal Status',
    value: 'Framework',
    trend: 'neutral',
    color: 'red',
    detail: 'MoU to be signed June 19 in Switzerland. Final accord still pending nuclear talks.',
  },
  {
    label: 'Nuclear Talks',
    value: 'Postponed',
    trend: 'neutral',
    color: 'slate',
    detail: 'Set aside for future negotiations. Enrichment stockpile remains unresolved.',
  },
];

export const newsItems: NewsItem[] = [
  {
    title: 'U.S. and Iran announce a deal to end the war, reopen Strait of Hormuz',
    source: 'NPR',
    url: 'https://www.npr.org/2026/06/15/nx-s1-5858590/us-iran-deal-updates',
    time: '2 hours ago',
  },
  {
    title: 'Trump confirms agreement, says blockade lifted immediately',
    source: 'CBS News',
    url: 'https://www.youtube.com/watch?v=GeiblhCUx3E',
    time: '3 hours ago',
  },
  {
    title: 'Pakistan PM Sharif brokered the peace framework',
    source: 'Reuters',
    url: 'https://www.youtube.com/watch?v=K1WPONFsXbg',
    time: '4 hours ago',
  },
  {
    title: 'Strait of Hormuz reopening timeline: what we know',
    source: 'Sky News',
    url: 'https://www.youtube.com/watch?v=44JJOO9DBYw',
    time: '5 hours ago',
  },
  {
    title: 'Nuclear program negotiations postponed to later stage',
    source: 'Axios',
    url: 'https://www.axios.com/2026/04/27/iran-us-hormuz-strait-nuclear-talks-proposal-pakistan',
    time: '6 hours ago',
  },
  {
    title: 'Qatari negotiators fly to Tehran to finalize details',
    source: 'NBC News',
    url: 'https://www.nbcnews.com/world/iran/us-iran-deal-expected-reopen-strait-hormuz-signed-days-both-sides-say-rcna349916',
    time: '7 hours ago',
  },
];

export const timeline: TimelineEvent[] = [
  { date: 'June 15, 2026', description: 'Trump and Pakistan PM confirm peace deal. Military operations halt. Strait of Hormuz to reopen.' },
  { date: 'June 19, 2026', description: 'MoU signing ceremony in Switzerland. US-Iran delegation meetings.' },
  { date: 'June 2026 (TBD)', description: 'Strait clearance operations begin. First tankers transit expected within 72 hours of signing.' },
  { date: 'Later 2026', description: 'Nuclear negotiations commence. Enrichment cap and stockpile reduction on agenda.' },
];
// works
// tweak
// nudge
