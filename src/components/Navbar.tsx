import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  GraduationCap,
  Menu,
  Phone,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/departments', label: 'Departments' },
  { to: '/courses', label: 'Courses' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/placements', label: 'Placements' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news-events', label: 'News & Events' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/20 bg-[#09090B]/90 backdrop-blur-xl">
      {/* Top Institutional Bar */}
      <div className="hidden border-b border-white/5 bg-[#0D0D11] px-4 py-1.5 text-[11px] text-zinc-400 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#F3E5AB]">
              <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
              Autonomous • NAAC ‘A’ Grade • Periyar University Affiliated
            </span>
            <span className="text-zinc-600">|</span>
            <span>UGC 2(f) & 12(B) • DBT Star College Scheme • Estd. 1994</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+919363222137"
              className="inline-flex items-center gap-1 text-zinc-300 transition hover:text-[#F3E5AB]"
            >
              <Phone className="h-3 w-3 text-[#D4AF37]" />
              +91 93632 22137
            </a>
            <span className="text-zinc-700">|</span>
            <Link
              to="/student-portal"
              className="inline-flex items-center gap-1 text-zinc-300 transition hover:text-[#F3E5AB]"
            >
              <UserCheck className="h-3 w-3 text-[#D4AF37]" />
              Student Portal
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-zinc-300 transition hover:text-[#F3E5AB]"
            >
              <ShieldCheck className="h-3 w-3 text-[#D4AF37]" />
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src="/crest.svg"
            alt="MCAS Crest"
            className="h-10 w-10 shrink-0 rounded-xl border border-[#D4AF37]/30 transition group-hover:border-[#D4AF37]"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-wide text-white sm:text-xl">
              MUTHAYAMMAL
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#D4AF37] sm:text-[11px]">
              College of Arts &amp; Science (Autonomous)
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition ${
                  isActive
                    ? 'bg-[#D4AF37]/15 text-[#F3E5AB]'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTAs & Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/student-portal"
            className="hidden items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-2 text-xs font-semibold text-[#F3E5AB] transition hover:bg-[#D4AF37]/20 sm:inline-flex"
          >
            <GraduationCap className="h-4 w-4 text-[#D4AF37]" />
            Student Portal
          </Link>
          <Link
            to="/admissions"
            className="hidden rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#B58C28] px-3.5 py-2 text-xs font-bold text-[#09090B] shadow-lg shadow-[#D4AF37]/15 transition hover:brightness-110 md:inline-flex"
          >
            Enquire Now
          </Link>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#111114] text-[#F3E5AB] transition hover:border-[#D4AF37] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#0C0C0F] xl:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4">
              <div className="mb-3 rounded-lg border border-[#D4AF37]/20 bg-[#141418] px-3 py-2 text-[11px] text-[#F3E5AB]">
                Autonomous • NAAC ‘A’ Grade • Periyar University • Rasipuram
              </div>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F3E5AB]'
                          : 'bg-[#141418] text-zinc-300 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-3">
                <Link
                  to="/student-portal"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-2.5 text-xs font-semibold text-[#F3E5AB]"
                >
                  <GraduationCap className="h-4 w-4" />
                  Student Portal
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#18181D] px-3 py-2.5 text-xs font-semibold text-zinc-200"
                >
                  <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                  Admin Dashboard
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
