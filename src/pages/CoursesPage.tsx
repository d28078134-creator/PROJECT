import { ArrowRight, CheckCircle2, Clock, GraduationCap, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { ACADEMIES, COURSES } from '../data/collegeData';
import type { ProgrammeLevel } from '../types/college';

const LEVELS: Array<'All' | ProgrammeLevel> = ['All', 'UG', 'PG', 'Diploma', 'Ph.D.'];

export function CoursesPage() {
  const [searchParams] = useSearchParams();
  const initialLevel = (searchParams.get('level') as 'All' | ProgrammeLevel) || 'All';
  const initialDept = searchParams.get('department') || '';

  const [level, setLevel] = useState<'All' | ProgrammeLevel>(
    LEVELS.includes(initialLevel) ? initialLevel : 'All'
  );
  const [academy, setAcademy] = useState<string>('All Academies');
  const [query, setQuery] = useState<string>(initialDept);

  const filtered = useMemo(() => {
    return COURSES.filter((course) => {
      const matchLevel = level === 'All' || course.level === level;
      const matchAcademy = academy === 'All Academies' || course.academy === academy;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        course.name.toLowerCase().includes(q) ||
        course.departmentName.toLowerCase().includes(q) ||
        course.eligibility.toLowerCase().includes(q);
      return matchLevel && matchAcademy && matchQuery;
    });
  }, [level, academy, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Autonomous CBCS Curriculum"
        title="Undergraduate, Postgraduate, Diploma & Ph.D. Courses"
        subtitle="Muthayammal College of Arts and Science (Autonomous) offers 28 UG tracks, 9 PG programmes, 3 Diploma certifications, and 5 Ph.D. research programmes affiliated to Periyar University, Salem."
      />

      {/* Summary Badges */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'UG Programmes', count: '28 Courses' },
          { label: 'PG Programmes', count: '9 Courses' },
          { label: 'Diploma Courses', count: '3 Programmes' },
          { label: 'Doctoral Research', count: '5 Ph.D. Tracks' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#D4AF37]/25 bg-[#111114] px-4 py-3"
          >
            <div className="font-mono text-lg font-bold text-[#F3E5AB]">{stat.count}</div>
            <div className="text-xs text-zinc-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-[#111114] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevel(lvl)}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                  level === lvl
                    ? 'bg-[#D4AF37] text-[#09090B]'
                    : 'bg-[#18181D] text-zinc-300 hover:text-white'
                }`}
              >
                {lvl === 'All' ? 'All Levels' : lvl}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by course or department..."
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#09090B] py-2 pr-4 pl-10 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
          {ACADEMIES.map((acad) => (
            <button
              key={acad}
              type="button"
              onClick={() => setAcademy(acad)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                academy === acad
                  ? 'border border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3E5AB]'
                  : 'border border-white/10 bg-[#09090B] text-zinc-400 hover:text-white'
              }`}
            >
              {acad}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 text-xs text-zinc-400">
        Showing <span className="font-mono font-semibold text-[#F3E5AB]">{filtered.length}</span>{' '}
        programmes
      </div>

      {/* Course Cards */}
      <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => (
          <div
            key={course.id}
            className="obsidian-card gold-border-glow flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#D4AF37]/15 px-2.5 py-1 font-mono text-[11px] font-bold text-[#F3E5AB]">
                  {course.level}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {course.duration}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-white">{course.name}</h3>
              <p className="mt-1 text-xs font-medium text-[#D4AF37]">
                Dept. of {course.departmentName}
              </p>

              <div className="mt-4 rounded-xl border border-white/10 bg-[#0B0B0E] p-3 text-xs">
                <span className="font-semibold text-zinc-400">Eligibility: </span>
                <span className="text-zinc-200">{course.eligibility}</span>
              </div>

              <ul className="mt-4 space-y-1.5">
                {course.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2 text-xs text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={`/admissions?level=${encodeURIComponent(course.level)}&department=${encodeURIComponent(
                course.departmentName
              )}&programme=${encodeURIComponent(course.name)}`}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2.5 text-xs font-bold text-[#F3E5AB] transition hover:bg-[#D4AF37] hover:text-[#09090B]"
            >
              <GraduationCap className="h-4 w-4" />
              Apply / Enquire
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
