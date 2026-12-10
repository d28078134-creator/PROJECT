import {
  Database,
  FileSpreadsheet,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Newspaper,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ACADEMIES, DEPARTMENTS } from '../data/collegeData';
import {
  addFacultyMember,
  addNewsEvent,
  authenticateAdmin,
  deleteAdmissionEnquiry,
  deleteFacultyMember,
  deleteNewsEvent,
  getBackendStatus,
  getSavedAdminSession,
  listAdmissionEnquiries,
  listContactMessages,
  listFaculty,
  listNewsEvents,
  listStudentRecords,
  signOutAdmin,
  updateAdmissionStatus,
  updateContactMessageStatus,
  type AdminSession,
} from '../services/collegeBackend';
import type {
  AdmissionEnquiry,
  ContactMessage,
  EnquiryStatus,
  FacultyMember,
  MessageStatus,
  NewsCategory,
  NewsEvent,
  StudentRecord,
} from '../types/college';

type AdminTab = 'overview' | 'admissions' | 'news' | 'faculty' | 'messages';

export function AdminDashboardPage() {
  const [session, setSession] = useState<AdminSession | null>(() => getSavedAdminSession());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [enquiries, setEnquiries] = useState<AdmissionEnquiry[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [news, setNews] = useState<NewsEvent[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);

  // New News Form
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCat, setNewsCat] = useState<NewsCategory>('Academic');
  const [newsDate, setNewsDate] = useState('2026-04-20');
  const [newsVenue, setNewsVenue] = useState('');
  const [newsSummary, setNewsSummary] = useState('');

  // New Faculty Form
  const [facName, setFacName] = useState('');
  const [facDesig, setFacDesig] = useState('Assistant Professor');
  const [facDept, setFacDept] = useState(DEPARTMENTS[0].name);
  const [facAcademy, setFacAcademy] = useState<string>(ACADEMIES[1]);
  const [facQual, setFacQual] = useState('M.Sc., Ph.D.');
  const [facSpec, setFacSpec] = useState('');
  const [facEmail, setFacEmail] = useState('');

  const backendStatus = getBackendStatus();

  const loadAll = async () => {
    const [enq, msg, fac, nws, stu] = await Promise.all([
      listAdmissionEnquiries(),
      listContactMessages(),
      listFaculty(),
      listNewsEvents(),
      listStudentRecords(),
    ]);
    setEnquiries(enq);
    setMessages(msg);
    setFaculty(fac);
    setNews(nws);
    setStudents(stu);
  };

  useEffect(() => {
    if (session) {
      loadAll();
    }
  }, [session]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await authenticateAdmin(email, password);
      if (res.error || !res.session) {
        setAuthError(res.error || 'Authentication failed.');
      } else {
        setSession(res.session);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setSession(null);
  };

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    await updateAdmissionStatus(id, status);
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const handleDeleteEnquiry = async (id: string) => {
    await deleteAdmissionEnquiry(id);
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleMsgStatus = async (id: string, status: MessageStatus) => {
    await updateContactMessageStatus(id, status);
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
  };

  const handleCreateNews = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsSummary.trim()) return;
    const created = await addNewsEvent({
      title: newsTitle.trim(),
      category: newsCat,
      event_date: newsDate,
      venue: newsVenue.trim() || 'Rasipuram Campus',
      summary: newsSummary.trim(),
      featured: true,
    });
    setNews((prev) => [created, ...prev]);
    setNewsTitle('');
    setNewsVenue('');
    setNewsSummary('');
  };

  const handleDeleteNews = async (id: string) => {
    await deleteNewsEvent(id);
    setNews((prev) => prev.filter((n) => n.id !== id));
  };

  const handleCreateFaculty = async (e: FormEvent) => {
    e.preventDefault();
    if (!facName.trim() || !facSpec.trim()) return;
    const created = await addFacultyMember({
      name: facName.trim(),
      designation: facDesig.trim(),
      department: facDept,
      academy: facAcademy,
      qualification: facQual.trim(),
      specialization: facSpec.trim(),
      email: facEmail.trim() || 'info@muthayammal.in',
    });
    setFaculty((prev) => [created, ...prev]);
    setFacName('');
    setFacSpec('');
    setFacEmail('');
  };

  const handleDeleteFaculty = async (id: string) => {
    await deleteFacultyMember(id);
    setFaculty((prev) => prev.filter((f) => f.id !== id));
  };

  if (!session) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-md">
          <SectionHeading
            align="center"
            eyebrow="Restricted Governance Console"
            title="Secure Admin Dashboard"
            subtitle="Role-verified institutional portal for Admissions, Faculty Directory, News & Events, and Campus Communications."
          />

          <div className="obsidian-card mt-10 rounded-2xl p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F3E5AB]">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                Administrator Sign-In
              </div>
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#F3E5AB]">
                {backendStatus.mode === 'supabase' ? 'Supabase Auth + RLS' : 'Preview Guard'}
              </span>
            </div>

            {authError && (
              <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Admin Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@muthayammal.in"
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B58C28] px-6 py-3.5 text-sm font-bold text-[#09090B] transition hover:brightness-110 disabled:opacity-60"
              >
                <Lock className="h-4 w-4" />
                {authLoading ? 'Verifying...' : 'Unlock Admin Dashboard'}
              </button>
            </form>

            {backendStatus.mode === 'local' && (
              <div className="mt-6 rounded-xl border border-[#D4AF37]/25 bg-[#0D0D10] p-4 text-xs">
                <p className="font-semibold text-[#F3E5AB]">Local Preview Admin Access</p>
                <p className="mt-1 text-zinc-400">
                  Email: <span className="font-mono text-white">admin@muthayammal.in</span>
                  <br />
                  Password: <span className="font-mono text-white">MCAS@Admin2026</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('admin@muthayammal.in');
                    setPassword('MCAS@Admin2026');
                  }}
                  className="mt-3 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 text-[11px] font-semibold text-[#F3E5AB] hover:bg-[#D4AF37]/20"
                >
                  Auto-Fill Demo Admin Credentials
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Admin Top Header */}
      <div className="obsidian-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
            <ShieldCheck className="h-4 w-4" />
            MCAS Administrative Console
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">{session.name}</h1>
          <p className="text-xs text-zinc-400">
            Signed in as {session.email} • Backend: <span className="text-[#F3E5AB]">{backendStatus.label}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#18181D] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-red-400/50 hover:text-red-300"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'admissions', label: `Admissions (${enquiries.length})`, icon: FileSpreadsheet },
          { id: 'news', label: `News & Events (${news.length})`, icon: Newspaper },
          { id: 'faculty', label: `Faculty (${faculty.length})`, icon: Users },
          { id: 'messages', label: `Messages & Students (${messages.length})`, icon: Inbox },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as AdminTab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                tab === item.id
                  ? 'bg-[#D4AF37] text-[#09090B]'
                  : 'border border-white/10 bg-[#111114] text-zinc-300 hover:border-[#D4AF37]/40'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB: OVERVIEW */}
      {tab === 'overview' && (
        <div className="mt-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Admission Enquiries', val: enquiries.length, icon: FileSpreadsheet },
              { label: 'Active Faculty', val: faculty.length, icon: Users },
              { label: 'Published Bulletins', val: news.length, icon: Newspaper },
              { label: 'Enrolled Student Profiles', val: students.length, icon: GraduationCap },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="obsidian-card rounded-2xl p-5">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>{kpi.label}</span>
                    <Icon className="h-4 w-4 text-[#D4AF37]" />
                  </div>
                  <div className="mt-2 font-mono text-3xl font-bold text-[#F3E5AB]">{kpi.val}</div>
                </div>
              );
            })}
          </div>

          <div className="obsidian-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <Database className="h-4 w-4" />
              Supabase Integration Status
            </div>
            <p className="mt-2 text-sm text-zinc-300">
              Current Mode: <strong className="text-white">{backendStatus.label}</strong>. To connect a live Supabase PostgreSQL instance with Row-Level Security, copy{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#F3E5AB]">.env.example</code> to{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#F3E5AB]">.env</code> and execute{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#F3E5AB]">supabase/schema.sql</code> in your Supabase SQL Editor.
            </p>
          </div>
        </div>
      )}

      {/* TAB: ADMISSIONS */}
      {tab === 'admissions' && (
        <div className="obsidian-card mt-8 overflow-hidden rounded-2xl p-6">
          <h2 className="font-display text-2xl font-semibold text-white">
            Admission Enquiries Queue
          </h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-zinc-400">
                  <th className="py-3 pr-4">Applicant</th>
                  <th className="py-3 pr-4">Programme</th>
                  <th className="py-3 pr-4">Marks / Stream</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {enquiries.map((enq) => (
                  <tr key={enq.id}>
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold text-white">{enq.full_name}</div>
                      <div className="text-xs text-zinc-400">
                        {enq.phone} • {enq.city_district}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="rounded bg-[#D4AF37]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F3E5AB]">
                        {enq.level}
                      </span>
                      <div className="mt-1 text-xs text-zinc-200">{enq.programme}</div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-zinc-300">
                      {enq.marks_percentage} ({enq.previous_qualification})
                    </td>
                    <td className="py-3.5 pr-4">
                      <select
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq.id, e.target.value as EnquiryStatus)}
                        className="rounded-lg border border-[#D4AF37]/30 bg-[#09090B] px-2.5 py-1.5 text-xs text-[#F3E5AB] outline-none"
                      >
                        {(['Pending', 'Under Review', 'Shortlisted', 'Contacted', 'Enrolled'] as EnquiryStatus[]).map(
                          (st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          )
                        )}
                      </select>
                    </td>
                    <td className="py-3.5">
                      <button
                        type="button"
                        onClick={() => handleDeleteEnquiry(enq.id)}
                        className="rounded-lg p-2 text-zinc-400 hover:bg-red-500/15 hover:text-red-300"
                        title="Delete Enquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: NEWS & EVENTS CMS */}
      {tab === 'news' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleCreateNews} className="obsidian-card space-y-4 rounded-2xl p-6 lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-white">Publish News / Event</h3>
            <input
              required
              type="text"
              value={newsTitle}
              onChange={(e) => setNewsTitle(e.target.value)}
              placeholder="Headline Title"
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newsCat}
                onChange={(e) => setNewsCat(e.target.value as NewsCategory)}
                className="rounded-xl border border-white/15 bg-[#09090B] px-3 py-2.5 text-xs text-white outline-none"
              >
                {(['Academic', 'Research', 'Placement', 'Achievement', 'Cultural', 'Notice'] as NewsCategory[]).map(
                  (c) => (
                    <option key={c} value={c}>{c}</option>
                  )
                )}
              </select>
              <input
                type="date"
                value={newsDate}
                onChange={(e) => setNewsDate(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#09090B] px-3 py-2.5 text-xs text-white outline-none"
              />
            </div>
            <input
              type="text"
              value={newsVenue}
              onChange={(e) => setNewsVenue(e.target.value)}
              placeholder="Venue (e.g., Main Auditorium)"
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
            <textarea
              required
              rows={3}
              value={newsSummary}
              onChange={(e) => setNewsSummary(e.target.value)}
              placeholder="Announcement summary..."
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-xs font-bold text-[#09090B] hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              Publish Bulletin
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {news.map((item) => (
              <div
                key={item.id}
                className="obsidian-card flex items-start justify-between gap-4 rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="rounded bg-[#D4AF37]/15 px-2 py-0.5 font-semibold text-[#F3E5AB]">
                      {item.category}
                    </span>
                    <span className="font-mono text-zinc-400">{item.event_date}</span>
                  </div>
                  <h4 className="mt-2 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-400">{item.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteNews(item.id)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-red-500/15 hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: FACULTY DIRECTORY MANAGER */}
      {tab === 'faculty' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleCreateFaculty} className="obsidian-card space-y-4 rounded-2xl p-6 lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-white">Add Faculty Member</h3>
            <input
              required
              type="text"
              value={facName}
              onChange={(e) => setFacName(e.target.value)}
              placeholder="Full Name (e.g., Dr. K. Meena)"
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
            <input
              required
              type="text"
              value={facDesig}
              onChange={(e) => setFacDesig(e.target.value)}
              placeholder="Designation"
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
            <select
              value={facDept}
              onChange={(e) => setFacDept(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-xs text-white outline-none"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
            <select
              value={facAcademy}
              onChange={(e) => setFacAcademy(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-xs text-white outline-none"
            >
              {ACADEMIES.filter((a) => a !== 'All Academies').map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
            <input
              type="text"
              value={facQual}
              onChange={(e) => setFacQual(e.target.value)}
              placeholder="Qualification (e.g., M.Sc., Ph.D.)"
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
            <input
              required
              type="text"
              value={facSpec}
              onChange={(e) => setFacSpec(e.target.value)}
              placeholder="Research Specialization"
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
            <input
              type="email"
              value={facEmail}
              onChange={(e) => setFacEmail(e.target.value)}
              placeholder="Official Email"
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-xs font-bold text-[#09090B] hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              Add to Faculty Directory
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {faculty.map((member) => (
              <div
                key={member.id}
                className="obsidian-card flex items-center justify-between gap-4 rounded-2xl p-4"
              >
                <div>
                  <div className="font-semibold text-white">{member.name}</div>
                  <div className="text-xs text-[#D4AF37]">
                    {member.designation} • {member.department}
                  </div>
                  <div className="text-[11px] text-zinc-400">{member.qualification}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteFaculty(member.id)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-red-500/15 hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: CONTACT MESSAGES & STUDENTS */}
      {tab === 'messages' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="obsidian-card rounded-2xl p-6">
            <h3 className="font-display text-2xl font-semibold text-white">Contact Inbox</h3>
            <div className="mt-4 space-y-3">
              {messages.map((msg) => (
                <div key={msg.id} className="rounded-xl border border-white/10 bg-[#0B0B0E] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{msg.subject}</span>
                    <select
                      value={msg.status}
                      onChange={(e) => handleMsgStatus(msg.id, e.target.value as MessageStatus)}
                      className="rounded border border-[#D4AF37]/30 bg-[#111114] px-2 py-1 text-[11px] text-[#F3E5AB]"
                    >
                      <option value="Unread">Unread</option>
                      <option value="Replied">Replied</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                  <p className="mt-1 text-xs text-[#D4AF37]">
                    {msg.sender_name} ({msg.sender_email}) • {msg.category}
                  </p>
                  <p className="mt-2 text-xs text-zinc-300">{msg.message}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="obsidian-card rounded-2xl p-6">
            <h3 className="font-display text-2xl font-semibold text-white">
              Registered Student Portal Cohorts
            </h3>
            <div className="mt-4 space-y-3">
              {students.map((stu) => (
                <div key={stu.id} className="rounded-xl border border-white/10 bg-[#0B0B0E] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#F3E5AB]">
                      {stu.register_number}
                    </span>
                    <span className="text-xs text-emerald-400">CGPA: {stu.cgpa}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">{stu.full_name}</div>
                  <div className="text-xs text-zinc-400">
                    {stu.programme} • Sem {stu.semester} • Attendance {stu.attendance_percent}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
