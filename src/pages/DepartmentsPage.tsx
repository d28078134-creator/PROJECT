import { motion } from 'framer-motion';
import { ArrowRight, FlaskConical, GraduationCap, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { ACADEMIES, DEPARTMENTS } from '../data/collegeData';

export function DepartmentsPage() {
  const [searchParams] = useSearchParams();
  const initialAcademy = searchParams.get('academy') || 'All Academies';
  const [selectedAcademy, setSelectedAcademy] = useState<string>(initialAcademy);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return DEPARTMENTS.filter((dept) => {
      const matchesAcademy =
        selectedAcademy === 'All Academies' || dept.academy === selectedAcademy;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        dept.name.toLowerCase().includes(q) ||
        dept.hodName.toLowerCase().includes(q) ||
        dept.coursesOffered.some((c) => c.toLowerCase().includes(q));
      return matchesAcademy && matchesQuery;
    });
  }, [selectedAcademy, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="18 Academic Departments"
        title="Departments & Academies"
        subtitle="Explore department leadership, DBT Star College science hubs, research centres, laboratories, and affiliated degree streams."
      />

      {/* Filter Bar */}
      <div className="mt-10 space-y-4">
        <div className="flex flex-wrap gap-2">
          {ACADEMIES.map((academy) => (
            <button
              key={academy}
              type="button"
              onClick={() => setSelectedAcademy(academy)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedAcademy === academy
                  ? 'bg-[#D4AF37] text-[#09090B]'
                  : 'border border-[#D4AF37]/25 bg-[#111114] text-zinc-300 hover:border-[#D4AF37]/60'
              }`}
            >
              {academy}
            </button>
          ))}
        </div>

        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search department, HOD, or course..."
            className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#111114] py-2.5 pr-4 pl-10 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#D4AF37]"
          />
        </div>
      </div>

      {/* Department Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((dept, index) => (
          <motion.div
            key={dept.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
            className="obsidian-card gold-border-glow flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#D4AF37]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F3E5AB]">
                  Estd. {dept.established}
                </span>
                {dept.dbtStar && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-300">
                    <FlaskConical className="h-3 w-3" />
                    DBT Star Scheme
                  </span>
                )}
                {dept.researchCenter && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2 py-1 text-[10px] font-semibold text-[#F3E5AB]">
                    <Sparkles className="h-3 w-3" />
                    Ph.D. Research
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl font-semibold text-white">{dept.name}</h3>
              <p className="mt-1 text-xs font-medium text-[#D4AF37]">{dept.academy}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{dept.overview}</p>

              <div className="mt-4 rounded-xl border border-white/10 bg-[#0C0C0F] p-3 text-xs">
                <span className="text-zinc-500">{dept.hodRole}: </span>
                <span className="font-semibold text-white">{dept.hodName}</span>
              </div>

              <div className="mt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Programmes Offered
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {dept.coursesOffered.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Key Facilities
                </p>
                <ul className="mt-1.5 space-y-1 text-xs text-zinc-400">
                  {dept.facilities.map((fac) => (
                    <li key={fac}>• {fac}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <Link
                to={`/courses?department=${encodeURIComponent(dept.name)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3E5AB] hover:text-[#D4AF37]"
              >
                <GraduationCap className="h-4 w-4" />
                Course Details
              </Link>
              <Link
                to={`/admissions?department=${encodeURIComponent(dept.name)}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#D4AF37] hover:text-[#F3E5AB]"
              >
                Enquire
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
