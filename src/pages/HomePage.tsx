import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  FlaskConical,
  GraduationCap,
  Microscope,
  Sparkles,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import {
  COLLEGE_INFO,
  DEPARTMENTS,
  GALLERY_ITEMS,
  PLACEMENT_PARTNERS,
} from '../data/collegeData';
import { listNewsEvents } from '../services/collegeBackend';
import type { NewsEvent } from '../types/college';

const ACADEMY_CARDS = [
  {
    name: 'Academy of IT & Computer Applications',
    desc: 'B.Sc. Computer Science, AI & ML, Cyber Security, Data Science, BCA, IT & M.Sc. CS.',
    icon: Sparkles,
    badge: 'AI & Cloud',
  },
  {
    name: 'Academy of Life Sciences',
    desc: 'DBT Star College Scheme departments in Biotechnology, Biochemistry, Microbiology, Zoology & CLT.',
    icon: Microscope,
    badge: 'DBT Star Scheme',
  },
  {
    name: 'Academy of Sciences',
    desc: 'Mathematics, Statistics, Physics, Chemistry, Electronics & Communication, and IoT.',
    icon: FlaskConical,
    badge: 'Ph.D. Research',
  },
  {
    name: 'Academy of Business Studies',
    desc: 'B.Com (General, CA, PA, IT), BBA, M.Com., and Ph.D. Commerce with FinTech training.',
    icon: Briefcase,
    badge: 'Commerce & Mgmt',
  },
  {
    name: 'Academy of Humanities & Applied Arts',
    desc: 'English & Tamil Literature, Textile & Fashion Designing, and Hotel Management & Catering.',
    icon: BookOpen,
    badge: 'Arts & Design',
  },
];

export function HomePage() {
  const [news, setNews] = useState<NewsEvent[]>([]);

  useEffect(() => {
    listNewsEvents().then((items) => setNews(items.slice(0, 3)));
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/20 hero-grid-bg">
        <div className="absolute inset-0">
          <img
            src="/images/campus-hero.jpg"
            alt="Muthayammal College of Arts and Science Campus"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/90 to-[#09090B]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3E5AB]">
                <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
                Autonomous • NAAC ‘A’ Grade • Estd. 1994
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Muthayammal College{' '}
                <span className="gold-gradient-text block sm:inline">
                  of Arts &amp; Science
                </span>
              </h1>

              <p className="mt-4 font-display text-2xl italic text-[#F3E5AB] sm:text-3xl">
                {COLLEGE_INFO.tagline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {COLLEGE_INFO.parentGroup} — Rasipuram, Namakkal District. Affiliated to{' '}
                <span className="text-white">Periyar University, Salem</span>, recognized under{' '}
                <span className="text-white">UGC 2(f) &amp; 12(B)</span>, and honoured under the{' '}
                <span className="text-[#F3E5AB]">DBT Star College Scheme</span>.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B58C28] px-6 py-3.5 text-sm font-bold text-[#09090B] shadow-xl shadow-[#D4AF37]/20 transition hover:brightness-110"
                >
                  Apply for Admissions 2026–27
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#141418]/90 px-6 py-3.5 text-sm font-semibold text-[#F3E5AB] transition hover:border-[#D4AF37] hover:bg-[#1C1C22]"
                >
                  Explore 45+ Programmes
                </Link>
                <Link
                  to="/student-portal"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-zinc-200 transition hover:border-[#D4AF37]/40 hover:text-white"
                >
                  <GraduationCap className="h-4 w-4 text-[#D4AF37]" />
                  Student Portal
                </Link>
              </div>
            </motion.div>

            {/* Right Institutional Highlights Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="obsidian-card rounded-2xl p-6 sm:p-8">
                <div className="mb-5 flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                      Institutional Profile
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                      Three Decades of Merit
                    </h3>
                  </div>
                  <img src="/crest.svg" alt="MCAS" className="h-11 w-11" />
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {COLLEGE_INFO.keyMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/10 bg-[#0D0D10] p-4"
                    >
                      <div className="font-mono text-2xl font-bold text-[#F3E5AB] sm:text-3xl">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                        {metric.label}
                      </div>
                      <div className="mt-1 text-[11px] text-zinc-400">{metric.detail}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-2.5 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 p-4 text-xs text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Principal</span>
                    <span className="font-semibold text-white">Dr. S. P. Vijeikumar</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Founder Chairman</span>
                    <span className="font-semibold text-white">Shri. R. Kandasamy</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Campus Location</span>
                    <span className="font-semibold text-[#F3E5AB]">Rasipuram, Tamil Nadu</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FIVE ACADEMIES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Academic Architecture"
            title="Five Specialized Academies. Eighteen Departments."
            subtitle="Autonomous, outcome-based curricula spanning Life Sciences, Computing & AI, Physical Sciences, Commerce, Management, and Humanities."
          />
          <Link
            to="/departments"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#F3E5AB] transition hover:text-[#D4AF37]"
          >
            View all 18 departments
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACADEMY_CARDS.map((academy, idx) => {
            const Icon = academy.icon;
            return (
              <motion.div
                key={academy.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="obsidian-card gold-border-glow flex flex-col justify-between rounded-2xl p-6 transition"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F3E5AB]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-semibold text-[#F3E5AB]">
                      {academy.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {academy.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {academy.desc}
                  </p>
                </div>
                <Link
                  to={`/departments?academy=${encodeURIComponent(academy.name)}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] transition hover:text-[#F3E5AB]"
                >
                  Explore Departments
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            );
          })}

          {/* Research Center Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#D4AF37]/15 via-[#141418] to-[#09090B] p-6"
          >
            <div>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37] text-[#09090B]">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F3E5AB]">
                MCAR &amp; Doctoral Research
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Muthayammal Centre for Advanced Research (MCAR) drives funded R&amp;D and 5 Ph.D. tracks in Biotechnology, Biochemistry, Microbiology, Sciences &amp; Commerce.
              </p>
            </div>
            <Link
              to="/courses?level=Ph.D."
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F3E5AB]"
            >
              View Ph.D. Programmes
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CAMPUS LIFE & INFRASTRUCTURE SHOWCASE */}
      <section className="border-y border-white/5 bg-[#0D0D11] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Campus Infrastructure"
              title="Built for Discovery, Research & Holistic Growth"
              subtitle="From DBT Star-funded Life Sciences laboratories to AI computing studios and our double-height central library."
            />
            <Link
              to="/gallery"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#F3E5AB] hover:text-[#D4AF37]"
            >
              Open Campus Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {GALLERY_ITEMS.slice(1, 4).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group obsidian-card gold-border-glow overflow-hidden rounded-2xl transition"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/40 bg-[#09090B]/80 px-3 py-1 text-[11px] font-semibold text-[#F3E5AB]">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#F3E5AB]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{item.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PLACEMENT PARTNERS & NEWS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Placement Strip */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Career Launchpad"
              title="Training & Placement Cell"
              subtitle="Bridging rural talent with global corporate opportunities through structured aptitude, full-stack coding, and CSR industry partnerships."
            />
            <div className="mt-7 grid grid-cols-2 gap-3">
              {PLACEMENT_PARTNERS.slice(0, 8).map((partner) => (
                <div
                  key={partner.name}
                  className="rounded-xl border border-[#D4AF37]/20 bg-[#111114] px-4 py-3"
                >
                  <div className="text-sm font-semibold text-white">{partner.name}</div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">{partner.category}</div>
                </div>
              ))}
            </div>
            <Link
              to="/placements"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#F3E5AB] transition hover:bg-[#D4AF37]/20"
            >
              Explore Placement Cell &amp; Training
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Latest News & Events */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                  Campus Bulletins
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-white">
                  Latest News &amp; Events
                </h3>
              </div>
              <Link
                to="/news-events"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F3E5AB] hover:text-[#D4AF37]"
              >
                All Updates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {news.map((item) => (
                <div
                  key={item.id}
                  className="obsidian-card gold-border-glow rounded-2xl p-5 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-0.5 text-[11px] font-semibold text-[#F3E5AB]">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                      <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {item.event_date}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-zinc-400">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSIONS CALL TO ACTION */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-r from-[#141419] via-[#1B1914] to-[#111114] p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Admissions 2026–2027
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Begin Your Academic Journey at Muthayammal College
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Submit an online admission enquiry for UG, PG, Diploma, or Ph.D. programmes across {DEPARTMENTS.length} departments. Dedicated counselling support from our Rasipuram Admissions Office.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B58C28] px-6 py-3.5 text-sm font-bold text-[#09090B] shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-110"
              >
                <Users className="h-4 w-4" />
                Submit Enquiry
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 px-5 py-3.5 text-sm font-semibold text-[#F3E5AB] transition hover:bg-[#D4AF37]/10"
              >
                Contact Campus
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
