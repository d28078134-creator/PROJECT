import {
  Award,
  Bell,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  Lock,
  LogOut,
  Printer,
  User,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import {
  authenticateStudent,
  getBackendStatus,
  getSavedStudentSession,
  signOutStudent,
} from '../services/collegeBackend';
import type { StudentRecord } from '../types/college';

const DEMO_ACCOUNTS = [
  { reg: '24UCS1042', label: 'B.Sc. CS (AI & ML)' },
  { reg: '24UBT2018', label: 'B.Sc. Biotechnology' },
  { reg: '24UCM3089', label: 'B.Com. PA' },
];

export function StudentPortalPage() {
  const [student, setStudent] = useState<StudentRecord | null>(() => getSavedStudentSession());
  const [registerNo, setRegisterNo] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const backendStatus = getBackendStatus();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authenticateStudent(registerNo, passcode);
      if (res.error || !res.student) {
        setError(res.error || 'Unable to authenticate.');
      } else {
        setStudent(res.student);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    signOutStudent();
    setStudent(null);
    setRegisterNo('');
    setPasscode('');
  };

  if (!student) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-xl">
          <SectionHeading
            align="center"
            eyebrow="Autonomous Academic ERP"
            title="Student Portal Login"
            subtitle="Access your semester timetable, CIA internal marks, attendance record, fee clearance, and department circulars."
          />

          <div className="obsidian-card mt-10 rounded-2xl p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F3E5AB]">
                <Lock className="h-4 w-4 text-[#D4AF37]" />
                Student Authentication
              </div>
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#F3E5AB]">
                {backendStatus.mode === 'supabase' ? 'Supabase Auth' : 'Preview Store'}
              </span>
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  University Register Number
                </label>
                <input
                  required
                  type="text"
                  value={registerNo}
                  onChange={(e) => setRegisterNo(e.target.value)}
                  placeholder="e.g., 24UCS1042"
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 font-mono text-sm text-white uppercase outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Portal Passcode
                </label>
                <input
                  required
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter portal passcode"
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B58C28] px-6 py-3.5 text-sm font-bold text-[#09090B] transition hover:brightness-110 disabled:opacity-60"
              >
                <GraduationCap className="h-4 w-4" />
                {loading ? 'Signing In...' : 'Sign In to Student Dashboard'}
              </button>
            </form>

            {/* Quick Fill Demo Student Accounts */}
            <div className="mt-6 rounded-xl border border-[#D4AF37]/20 bg-[#0D0D10] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                Demo Student Accounts (Passcode: <span className="font-mono text-white">MCAS@2026</span>)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.reg}
                    type="button"
                    onClick={() => {
                      setRegisterNo(acc.reg);
                      setPasscode('MCAS@2026');
                      setError('');
                    }}
                    className="rounded-lg border border-white/10 bg-[#16161B] px-3 py-1.5 text-left text-xs transition hover:border-[#D4AF37]/50"
                  >
                    <span className="block font-mono font-bold text-[#F3E5AB]">{acc.reg}</span>
                    <span className="text-[10px] text-zinc-400">{acc.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalCredits = student.subjects.reduce((sum, s) => sum + s.credits, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Header Bar */}
      <div className="obsidian-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F3E5AB]">
            <User className="h-7 w-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#D4AF37] px-2 py-0.5 font-mono text-xs font-bold text-[#09090B]">
                {student.register_number}
              </span>
              <span className="text-xs text-zinc-400">Batch {student.batch}</span>
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold text-white">
              {student.full_name}
            </h1>
            <p className="text-sm text-[#F3E5AB]">
              {student.programme} • Semester {student.semester}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2.5 text-xs font-semibold text-[#F3E5AB] hover:bg-[#D4AF37]/20"
          >
            <Printer className="h-4 w-4" />
            Print Grade Card
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#18181D] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-red-400/50 hover:text-red-300"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="obsidian-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Current CGPA</span>
            <Award className="h-4 w-4 text-[#D4AF37]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#F3E5AB]">{student.cgpa}</div>
          <div className="mt-1 text-xs text-emerald-400">First Class with Distinction Track</div>
        </div>

        <div className="obsidian-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Attendance Percentage</span>
            <CalendarCheck className="h-4 w-4 text-[#D4AF37]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-white">
            {student.attendance_percent}%
          </div>
          <div className="mt-1 text-xs text-zinc-400">Eligible for Autonomous End-Sem Exams</div>
        </div>

        <div className="obsidian-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Registered Credits (Sem {student.semester})</span>
            <BookOpen className="h-4 w-4 text-[#D4AF37]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-white">{totalCredits}</div>
          <div className="mt-1 text-xs text-zinc-400">Mentor: {student.mentor_name}</div>
        </div>

        <div className="obsidian-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Tuition Fee Status</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-emerald-400">
            {student.fee_status}
          </div>
          <div className="mt-1 text-xs text-zinc-400">No Pending Dues for Current Term</div>
        </div>
      </div>

      {/* Subjects & Circulars */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="obsidian-card overflow-hidden rounded-2xl p-6 lg:col-span-8">
          <h2 className="font-display text-2xl font-semibold text-white">
            Coursework, CIA Marks &amp; Attendance
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            Continuous Internal Assessment (CIA) progress for Semester {student.semester}
          </p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-zinc-400">
                  <th className="py-3 pr-4">Code</th>
                  <th className="py-3 pr-4">Course Title</th>
                  <th className="py-3 pr-4">Credits</th>
                  <th className="py-3 pr-4">CIA Marks</th>
                  <th className="py-3">Attendance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {student.subjects.map((sub) => (
                  <tr key={sub.code}>
                    <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-[#F3E5AB]">
                      {sub.code}
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-medium text-white">{sub.title}</div>
                      <div className="text-xs text-zinc-500">{sub.faculty}</div>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-zinc-300">{sub.credits}</td>
                    <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-white">
                      {sub.internalMarks} / {sub.maxInternal}
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-[#D4AF37]"
                            style={{ width: `${sub.attendancePercent}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-zinc-300">
                          {sub.attendancePercent}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="obsidian-card rounded-2xl p-6 lg:col-span-4">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
            <Bell className="h-4 w-4" />
            Student Notices &amp; Circulars
          </div>
          <div className="space-y-3">
            {student.notices.map((notice) => (
              <div
                key={notice.title}
                className="rounded-xl border border-white/10 bg-[#0C0C10] p-4"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="rounded bg-[#D4AF37]/15 px-2 py-0.5 font-semibold text-[#F3E5AB]">
                    {notice.tag}
                  </span>
                  <span className="font-mono text-zinc-500">{notice.date}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-white">{notice.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
