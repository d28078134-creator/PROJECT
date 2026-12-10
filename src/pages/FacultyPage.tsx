import { Award, Mail, Search, UserCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ACADEMIES } from '../data/collegeData';
import { listFaculty } from '../services/collegeBackend';
import type { FacultyMember } from '../types/college';

export function FacultyPage() {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [academy, setAcademy] = useState<string>('All Academies');
  const [onlyLeaders, setOnlyLeaders] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    listFaculty().then(setFaculty);
  }, []);

  const filtered = useMemo(() => {
    return faculty.filter((member) => {
      const matchAcademy = academy === 'All Academies' || member.academy === academy;
      const matchLeader = !onlyLeaders || member.isHod || member.isDean;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.department.toLowerCase().includes(q) ||
        member.specialization.toLowerCase().includes(q) ||
        member.designation.toLowerCase().includes(q);
      return matchAcademy && matchLeader && matchQuery;
    });
  }, [faculty, academy, onlyLeaders, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Academic Mentors & Researchers"
        title="Faculty Directory"
        subtitle="Meet our Deans, Heads of Departments, Ph.D. research supervisors, and dedicated teaching faculty across Muthayammal College of Arts and Science (Autonomous)."
      />

      {/* Filter Controls */}
      <div className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-[#111114] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, department, specialization..."
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#09090B] py-2.5 pr-4 pl-10 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#D4AF37]"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlyLeaders((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              onlyLeaders
                ? 'bg-[#D4AF37] text-[#09090B]'
                : 'border border-[#D4AF37]/30 bg-[#09090B] text-[#F3E5AB]'
            }`}
          >
            <Award className="h-4 w-4" />
            {onlyLeaders ? 'Showing Deans & HODs' : 'Filter Deans & HODs'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
          {ACADEMIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setAcademy(item)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                academy === item
                  ? 'bg-[#D4AF37] text-[#09090B]'
                  : 'border border-white/10 bg-[#09090B] text-zinc-400 hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member) => (
          <div
            key={member.id}
            className="obsidian-card gold-border-glow flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 font-display text-xl font-bold text-[#F3E5AB]">
                  {member.name
                    .replace(/Dr\.|Prof\.|Mr\.|Ms\./g, '')
                    .trim()
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {member.isDean && (
                    <span className="rounded-md bg-[#D4AF37] px-2 py-0.5 text-[10px] font-bold text-[#09090B]">
                      Leadership / Dean
                    </span>
                  )}
                  {member.isHod && (
                    <span className="rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-semibold text-[#F3E5AB]">
                      HOD / Coordinator
                    </span>
                  )}
                </div>
              </div>

              <h3 className="font-display text-2xl font-semibold text-white">{member.name}</h3>
              <p className="mt-0.5 text-xs font-semibold text-[#D4AF37]">{member.designation}</p>
              <p className="mt-1 text-xs text-zinc-400">Dept. of {member.department}</p>

              <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-[#0B0B0E] p-3.5 text-xs">
                <div>
                  <span className="text-zinc-500">Qualification: </span>
                  <span className="font-medium text-zinc-200">{member.qualification}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Specialization: </span>
                  <span className="text-zinc-300">{member.specialization}</span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                {member.academy.replace('Academy of ', '')}
              </span>
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-1 text-[#F3E5AB] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
