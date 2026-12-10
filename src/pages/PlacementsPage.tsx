import { Briefcase, Building2, CheckCircle2, Code2, Mail, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { COLLEGE_INFO, PLACEMENT_PARTNERS } from '../data/collegeData';

const TRAINING_PILLARS = [
  {
    title: 'Technical & Full-Stack Readiness',
    desc: 'Hands-on training in C, Python, Java, Full Stack Development, SQL, and Cloud fundamentals delivered with IBM SkillBuild & Infosys Springboard.',
    icon: Code2,
  },
  {
    title: 'Aptitude & Analytical Reasoning',
    desc: 'Structured semester-wise modules in quantitative aptitude, logical reasoning, and verbal ability tailored for national IT & banking drives.',
    icon: Users,
  },
  {
    title: 'Corporate Mock Drives & Soft Skills',
    desc: 'Group discussions, resume clinics, alumni mentoring, and CSR employability bootcamps with Tata Strive, GTT, and Anudip Foundation.',
    icon: Briefcase,
  },
];

export function PlacementsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Training & Placement Cell"
        title="Preparing Rural Scholars for Global Careers"
        subtitle="Dedicated employability training, CSR skill academies, and on-campus / off-campus recruitment drives bridging Muthayammal graduates with leading enterprises."
      />

      {/* Placement Coordinator & Overview */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="obsidian-card overflow-hidden rounded-2xl lg:col-span-7">
          <img
            src="/images/auditorium.jpg"
            alt="MCAS Placement & Seminar Auditorium"
            className="h-64 w-full object-cover"
          />
          <div className="p-6 sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Industry-Aligned Finishing School
            </span>
            <h3 className="mt-2 font-display text-3xl font-semibold text-white">
              Structured Employability Ecosystem
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              The Training &amp; Placement Cell at Muthayammal College of Arts and Science (Autonomous) partners with major technology and CSR skill organizations to ensure students across Computer Science, Life Sciences, Physical Sciences, and Commerce graduate career-ready.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                'Student Career Orientation from Semester I',
                'Infosys Springboard & IBM SkillBuild Certifications',
                'Domain-Specific Coding & Lab Readiness',
                'Dedicated On-Campus & Pooled Drive Hosting',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#D4AF37]/15 via-[#141418] to-[#09090B] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F3E5AB]">
              Placement Office Contact
            </p>
            <h4 className="mt-2 font-display text-2xl font-bold text-white">
              {COLLEGE_INFO.contacts.placementCoordinator}
            </h4>
            <p className="text-sm text-[#D4AF37]">Placement Coordinator</p>
            <p className="mt-3 text-sm text-zinc-300">
              For campus recruitment scheduling, corporate MoUs, internship drives, and placement archive enquiries:
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a
                href={`mailto:${COLLEGE_INFO.contacts.placementEmail}`}
                className="flex items-center gap-2 font-medium text-[#F3E5AB] hover:underline"
              >
                <Mail className="h-4 w-4 text-[#D4AF37]" />
                {COLLEGE_INFO.contacts.placementEmail}
              </a>
              <p className="text-xs text-zinc-400">
                Phone: {COLLEGE_INFO.contacts.landline} • {COLLEGE_INFO.contacts.mobiles[0]}
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#09090B] hover:brightness-110"
            >
              Schedule a Recruitment Drive
            </Link>
          </div>

          <div className="obsidian-card rounded-2xl p-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <Building2 className="h-4 w-4" />
              Industry Collaborations
            </div>
            <p className="text-sm text-zinc-300">
              Active academic-industry training tie-ups include{' '}
              <span className="text-white">
                Infosys Springboard, TCS, IBM SkillBuild, Tata Strive, GTT, and Anudip Foundation
              </span>
              .
            </p>
          </div>
        </div>
      </div>

      {/* Training Pillars */}
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {TRAINING_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div key={pillar.title} className="obsidian-card gold-border-glow rounded-2xl p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F3E5AB]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">{pillar.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{pillar.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Corporate Recruiters & CSR Partners */}
      <div className="mt-16">
        <h3 className="font-display text-3xl font-semibold text-white">
          Key Recruiters &amp; Skill Partners
        </h3>
        <p className="mt-2 text-sm text-zinc-400">
          Verified corporate recruiters and CSR skill-training partners engaging with MCAS cohorts.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PLACEMENT_PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="obsidian-card gold-border-glow rounded-2xl p-5"
            >
              <span className="inline-block rounded-md bg-[#D4AF37]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F3E5AB]">
                {partner.category}
              </span>
              <h4 className="mt-3 font-display text-xl font-bold text-white">{partner.name}</h4>
              <p className="mt-1 text-xs text-zinc-400">{partner.sector}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
