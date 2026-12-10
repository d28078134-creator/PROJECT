import { Award, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COLLEGE_INFO } from '../data/collegeData';

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#060608] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/crest.svg"
                alt="MCAS Crest"
                className="h-11 w-11 rounded-xl border border-[#D4AF37]/30"
              />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Muthayammal College
                </h3>
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#D4AF37]">
                  of Arts &amp; Science (Autonomous)
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">
              {COLLEGE_INFO.tagline} A Unit of VANETRA Group, established in 1994 under the Muthayammal Educational Trust and Research Foundation.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/25 bg-[#D4AF37]/10 px-3 py-1.5 text-xs text-[#F3E5AB]">
              <Award className="h-4 w-4 text-[#D4AF37]" />
              NAAC ‘A’ Grade • DBT Star College
            </div>
          </div>

          {/* Quick Exploration */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3E5AB]">
              Explore Campus
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="transition hover:text-[#F3E5AB]">About Our College</Link></li>
              <li><Link to="/departments" className="transition hover:text-[#F3E5AB]">Academic Departments</Link></li>
              <li><Link to="/courses" className="transition hover:text-[#F3E5AB]">UG, PG, Diploma &amp; Ph.D. Courses</Link></li>
              <li><Link to="/faculty" className="transition hover:text-[#F3E5AB]">Faculty Directory</Link></li>
              <li><Link to="/placements" className="transition hover:text-[#F3E5AB]">Training &amp; Placements</Link></li>
              <li><Link to="/gallery" className="transition hover:text-[#F3E5AB]">Campus Gallery</Link></li>
            </ul>
          </div>

          {/* Portals & Admissions */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3E5AB]">
              Portals &amp; Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/admissions" className="transition hover:text-[#F3E5AB]">Online Admission Enquiry</Link></li>
              <li><Link to="/student-portal" className="transition hover:text-[#F3E5AB]">Student Dashboard Portal</Link></li>
              <li><Link to="/news-events" className="transition hover:text-[#F3E5AB]">News, Notices &amp; Events</Link></li>
              <li><Link to="/contact" className="transition hover:text-[#F3E5AB]">Contact Campus Office</Link></li>
              <li>
                <Link to="/admin" className="inline-flex items-center gap-1.5 text-[#D4AF37] transition hover:text-[#F3E5AB]">
                  <ShieldCheck className="h-4 w-4" />
                  Secure Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Address & Contact */}
          <div className="space-y-3 text-sm">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3E5AB]">
              Official Contact
            </h4>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <span>
                {COLLEGE_INFO.address.line2}, {COLLEGE_INFO.address.district}
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <div>
                <p>+91 93632 22137 / 99655 85437</p>
                <p className="text-xs text-zinc-500">Landline: 04287-222137 • Fax: 04287-220227</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <div className="space-y-0.5">
                <p>info@muthayammal.in</p>
                <p className="text-xs text-zinc-500">admission@muthayammal.in</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COLLEGE_INFO.name} ({COLLEGE_INFO.statusLabel}). All rights reserved.
          </p>
          <p>
            Affiliated to Periyar University, Salem • {COLLEGE_INFO.ugcStatus}
          </p>
        </div>
      </div>
    </footer>
  );
}
