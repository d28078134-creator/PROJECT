import { Calendar, MapPin, Search, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { listNewsEvents } from '../services/collegeBackend';
import type { NewsCategory, NewsEvent } from '../types/college';

const CATEGORIES: Array<'All' | NewsCategory> = [
  'All',
  'Academic',
  'Research',
  'Placement',
  'Achievement',
  'Cultural',
  'Notice',
];

export function NewsEventsPage() {
  const [items, setItems] = useState<NewsEvent[]>([]);
  const [category, setCategory] = useState<'All' | NewsCategory>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    listNewsEvents().then(setItems);
  }, []);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [items, category, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Campus Announcements & Calendar"
        title="News & Events"
        subtitle="Stay informed about academic schedules, DBT Star workshops, campus placement drives, institutional achievements, and cultural celebrations."
      />

      {/* Filter Bar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#111114] p-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-[#D4AF37] text-[#09090B]'
                  : 'border border-white/10 bg-[#09090B] text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news or events..."
            className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#09090B] py-2 pr-3 pl-9 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#D4AF37]"
          />
        </div>
      </div>

      {/* Events List */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="obsidian-card gold-border-glow flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-0.5 text-[11px] font-semibold text-[#F3E5AB]">
                    {item.category}
                  </span>
                  {item.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-bold text-[#09090B]">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {item.event_date}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{item.summary}</p>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-3.5 text-xs text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{item.venue}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
