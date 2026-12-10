import { CheckCircle2, FileText, Mail, Phone, Send, Sparkles } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SectionHeading } from '../components/SectionHeading';
import { COLLEGE_INFO, COURSES } from '../data/collegeData';
import { getBackendStatus, submitAdmissionEnquiry } from '../services/collegeBackend';
import type { AdmissionEnquiry, ProgrammeLevel } from '../types/college';

const LEVELS: ProgrammeLevel[] = ['UG', 'PG', 'Diploma', 'Ph.D.'];

export function AdmissionsPage() {
  const [searchParams] = useSearchParams();
  const initialLevel = (searchParams.get('level') as ProgrammeLevel) || 'UG';
  const initialDept = searchParams.get('department') || '';
  const initialProg = searchParams.get('programme') || '';

  const [level, setLevel] = useState<ProgrammeLevel>(
    LEVELS.includes(initialLevel) ? initialLevel : 'UG'
  );

  const availableCourses = useMemo(
    () => COURSES.filter((c) => c.level === level),
    [level]
  );

  const [programme, setProgramme] = useState<string>(
    initialProg || availableCourses[0]?.name || ''
  );
  const [department, setDepartment] = useState<string>(
    initialDept || availableCourses[0]?.departmentName || ''
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cityDistrict, setCityDistrict] = useState('');
  const [prevQualification, setPrevQualification] = useState('');
  const [marksPercentage, setMarksPercentage] = useState('');
  const [hostelRequired, setHostelRequired] = useState(false);
  const [remarks, setRemarks] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<AdmissionEnquiry | null>(null);
  const [error, setError] = useState('');
  const backendStatus = getBackendStatus();

  const handleLevelChange = (newLevel: ProgrammeLevel) => {
    setLevel(newLevel);
    const first = COURSES.find((c) => c.level === newLevel);
    if (first) {
      setProgramme(first.name);
      setDepartment(first.departmentName);
    }
  };

  const handleProgrammeChange = (progName: string) => {
    setProgramme(progName);
    const found = COURSES.find((c) => c.name === progName);
    if (found) setDepartment(found.departmentName);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !email.trim() || !phone.trim() || !programme.trim()) {
      setError('Please complete all mandatory fields.');
      return;
    }
    setSubmitting(true);
    try {
      const saved = await submitAdmissionEnquiry({
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city_district: cityDistrict.trim() || 'Namakkal District',
        level,
        department,
        programme,
        previous_qualification: prevQualification.trim() || (level === 'UG' ? 'HSC / 10+2' : 'Bachelor Degree'),
        marks_percentage: marksPercentage.trim() || 'Awaiting Results',
        hostel_required: hostelRequired,
        remarks: remarks.trim(),
      });
      setSubmittedRecord(saved);
      setFullName('');
      setEmail('');
      setPhone('');
      setCityDistrict('');
      setPrevQualification('');
      setMarksPercentage('');
      setRemarks('');
    } catch {
      setError('Unable to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Admissions 2026–2027"
        title="Online Admission Enquiry"
        subtitle="Apply online for Undergraduate, Postgraduate, Diploma, and Ph.D. programmes at Muthayammal College of Arts and Science (Autonomous), Rasipuram."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Form */}
        <div className="obsidian-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/20 pb-4">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">
                Applicant Enquiry Form
              </h3>
              <p className="text-xs text-zinc-400">
                Submissions appear instantly in the Admissions Admin Queue.
              </p>
            </div>
            <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-medium text-[#F3E5AB]">
              {backendStatus.label}
            </span>
          </div>

          {submittedRecord ? (
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                <div>
                  <h4 className="font-display text-2xl font-semibold text-white">
                    Admission Enquiry Registered
                  </h4>
                  <p className="mt-2 text-sm text-zinc-200">
                    Thank you, <span className="font-semibold">{submittedRecord.full_name}</span>. Your enquiry for{' '}
                    <span className="font-semibold text-[#F3E5AB]">{submittedRecord.programme}</span> has been recorded.
                  </p>
                  <div className="mt-4 rounded-xl border border-white/10 bg-[#09090B]/70 p-3 font-mono text-xs text-zinc-300">
                    Reference ID: {submittedRecord.id} • Status: {submittedRecord.status}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="mt-5 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#09090B] hover:brightness-110"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                  {error}
                </div>
              )}

              {/* Level Pills */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Programme Level *
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => handleLevelChange(lvl)}
                      className={`rounded-xl py-2.5 text-xs font-bold transition ${
                        level === lvl
                          ? 'bg-[#D4AF37] text-[#09090B]'
                          : 'border border-white/10 bg-[#0D0D10] text-zinc-300 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Full Name (as per 10th/12th Marksheet) *
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Kavya Lakshmi S."
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@email.com"
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    City / District *
                  </label>
                  <input
                    required
                    type="text"
                    value={cityDistrict}
                    onChange={(e) => setCityDistrict(e.target.value)}
                    placeholder="e.g., Rasipuram, Namakkal"
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Preferred Programme ({level}) *
                </label>
                <select
                  value={programme}
                  onChange={(e) => handleProgrammeChange(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                >
                  {availableCourses.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name} — ({c.departmentName})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Previous Qualification / Stream
                  </label>
                  <input
                    type="text"
                    value={prevQualification}
                    onChange={(e) => setPrevQualification(e.target.value)}
                    placeholder="e.g., HSC Bio-Maths / B.Sc. CS"
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Marks / Percentage
                  </label>
                  <input
                    type="text"
                    value={marksPercentage}
                    onChange={(e) => setMarksPercentage(e.target.value)}
                    placeholder="e.g., 89% or Result Awaited"
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-[#0D0D10] p-3.5 text-sm text-zinc-300">
                <input
                  type="checkbox"
                  checked={hostelRequired}
                  onChange={(e) => setHostelRequired(e.target.checked)}
                  className="h-4 w-4 accent-[#D4AF37]"
                />
                <span>I require on-campus Hostel / College Bus Transport details</span>
              </label>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Additional Questions / Scholarship Queries
                </label>
                <textarea
                  rows={3}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Optional message for the Admissions Counselling Team..."
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B58C28] px-6 py-3.5 text-sm font-bold text-[#09090B] shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-110 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
              </button>
            </form>
          )}
        </div>

        {/* Admissions Info Sidebar */}
        <div className="space-y-6 lg:col-span-5">
          <div className="obsidian-card rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              <FileText className="h-4 w-4" />
              Admission Process &amp; Documents
            </div>
            <ol className="space-y-3 text-sm text-zinc-300">
              <li className="flex gap-3">
                <span className="font-mono font-bold text-[#F3E5AB]">01.</span>
                <span>Submit your online enquiry and select your preferred UG, PG, Diploma, or Ph.D. discipline.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-[#F3E5AB]">02.</span>
                <span>Attend academic counselling with our faculty advisors at the Rasipuram Admissions Cell or via phone.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-[#F3E5AB]">03.</span>
                <span>Verify original Transfer Certificate, 10th/12th or UG Mark Statements, Community Certificate, and Aadhaar.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-[#F3E5AB]">04.</span>
                <span>Confirm seat allotment and avail merit/rural/sports fee concessions where eligible.</span>
              </li>
            </ol>
          </div>

          <div className="obsidian-card rounded-2xl p-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              <Sparkles className="h-4 w-4" />
              Direct Admissions Desk
            </div>
            <p className="text-sm text-zinc-300">
              Speak directly with the Muthayammal College of Arts and Science Admissions Office (Mon–Sat, 9:00 AM – 5:00 PM).
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-white">
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span>{COLLEGE_INFO.contacts.mobiles.join(' / ')}</span>
              </div>
              <div className="flex items-center gap-2.5 text-white">
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span>Landline: {COLLEGE_INFO.contacts.landline}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#F3E5AB]">
                <Mail className="h-4 w-4 text-[#D4AF37]" />
                <span>{COLLEGE_INFO.contacts.admissionEmail}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
