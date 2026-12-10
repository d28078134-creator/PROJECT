import { motion } from 'framer-motion';
import { Award, BookOpen, Building, CheckCircle2, Compass, Shield } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { COLLEGE_INFO } from '../data/collegeData';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Established 1994 • VANETRA Group"
        title="About Muthayammal College of Arts and Science"
        subtitle="Three decades of empowering rural learners through autonomous academic rigour, scientific discovery, and value-based higher education."
      />

      {/* Heritage Banner */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="obsidian-card overflow-hidden rounded-2xl lg:col-span-6"
        >
          <img
            src="/images/campus-quad.jpg"
            alt="Muthayammal College Campus Quadrangle"
            className="h-72 w-full object-cover sm:h-80"
          />
          <div className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Institutional Heritage
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-white">
              Founded on the Philosophy of “Education for All”
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Established in 1994 under the Muthayammal Educational Trust and Research Foundation (a unit of the VANETRA Group), Muthayammal College of Arts and Science (Autonomous) serves students from Namakkal, Salem, and neighbouring districts as well as across South India.
            </p>
          </div>
        </motion.div>

        {/* Accreditations & Status */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {[
            {
              icon: Award,
              title: "NAAC 'A' Grade Accredited",
              desc: 'Recognized for sustained institutional quality in teaching-learning, research, governance, and student support.',
            },
            {
              icon: Building,
              title: 'Autonomous & Periyar University Affiliated',
              desc: 'Empowered with autonomous curriculum design and examination flexibility while affiliated to Periyar University, Salem.',
            },
            {
              icon: Shield,
              title: 'UGC 2(f) & 12(B) Recognized',
              desc: 'Certified under Sections 2(f) and 12(B) of the University Grants Commission Act, 1956.',
            },
            {
              icon: BookOpen,
              title: 'DBT Star College Scheme',
              desc: 'Selected by the Department of Biotechnology, Ministry of Science & Technology, Govt. of India for strengthening undergraduate science education.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="obsidian-card gold-border-glow rounded-2xl p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F3E5AB]">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="font-display text-xl font-semibold text-white">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="mt-16 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#D4AF37]/15 via-[#131317] to-[#09090B] p-8 lg:col-span-5">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3E5AB]">
            <Compass className="h-4 w-4 text-[#D4AF37]" />
            Our Vision
          </div>
          <blockquote className="font-display text-2xl italic leading-relaxed text-white sm:text-3xl">
            “{COLLEGE_INFO.vision}”
          </blockquote>
        </div>

        <div className="obsidian-card rounded-2xl p-8 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Our Mission
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-white">
            Five Pillars of Academic Purpose
          </h3>
          <ul className="mt-5 space-y-3.5">
            {COLLEGE_INFO.mission.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-zinc-300 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Leadership & Governance */}
      <div className="mt-20">
        <SectionHeading
          eyebrow="Institutional Leadership"
          title="Trustees & Academic Governance"
          subtitle="Guided by experienced educationists committed to academic rigour and rural empowerment."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLEGE_INFO.leadership.map((leader) => (
            <div key={leader.name} className="obsidian-card gold-border-glow rounded-2xl p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 font-display text-xl font-bold text-[#F3E5AB]">
                {leader.name
                  .replace(/Shri\.|Mr\.|Dr\./g, '')
                  .trim()
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                {leader.role}
              </span>
              <h4 className="mt-1 font-display text-2xl font-semibold text-white">
                {leader.name}
              </h4>
              <p className="mt-1 text-xs text-zinc-400">{leader.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{leader.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
