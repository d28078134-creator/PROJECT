import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { COLLEGE_INFO } from '../data/collegeData';
import { submitContactMessage } from '../services/collegeBackend';
import type { ContactMessage } from '../types/college';

export function ContactPage() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('General Enquiry');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<ContactMessage | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !subject.trim() || !message.trim()) return;
    setSubmitting(true);
    try {
      const saved = await submitContactMessage({
        sender_name: senderName.trim(),
        sender_email: senderEmail.trim(),
        phone: phone.trim(),
        category,
        subject: subject.trim(),
        message: message.trim(),
      });
      setSubmitted(saved);
      setSenderName('');
      setSenderEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Get in Touch"
        title="Contact Muthayammal College"
        subtitle="Reach our Rasipuram campus office, admissions desk, or placement coordinator for official enquiries and campus visits."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Verified Contact Info */}
        <div className="space-y-6 lg:col-span-5">
          <div className="obsidian-card rounded-2xl p-6 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h3 className="font-display text-xl font-semibold text-white">Campus Address</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                  {COLLEGE_INFO.address.line1}
                  <br />
                  {COLLEGE_INFO.address.line2}
                  <br />
                  {COLLEGE_INFO.address.district}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-white/10 pt-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h4 className="text-sm font-semibold text-white">Telephone &amp; Mobile</h4>
                <p className="mt-1 text-sm text-zinc-300">
                  Mobile: {COLLEGE_INFO.contacts.mobiles.join(', ')}
                </p>
                <p className="text-xs text-zinc-400">
                  Landline: {COLLEGE_INFO.contacts.landline} • Fax: {COLLEGE_INFO.contacts.fax}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-white/10 pt-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h4 className="text-sm font-semibold text-white">Official Email Channels</h4>
                <ul className="mt-1 space-y-1 text-sm text-zinc-300">
                  <li>General: <span className="text-[#F3E5AB]">{COLLEGE_INFO.contacts.infoEmail}</span></li>
                  <li>Admissions: <span className="text-[#F3E5AB]">{COLLEGE_INFO.contacts.admissionEmail}</span></li>
                  <li>Placements: <span className="text-[#F3E5AB]">{COLLEGE_INFO.contacts.placementEmail}</span></li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-white/10 pt-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h4 className="text-sm font-semibold text-white">Office Hours</h4>
                <p className="mt-1 text-sm text-zinc-300">Monday – Saturday: 9:00 AM to 5:00 PM IST</p>
              </div>
            </div>
          </div>

          <div className="obsidian-card overflow-hidden rounded-2xl">
            <img
              src="/images/campus-hero.jpg"
              alt="Rasipuram Campus"
              className="h-44 w-full object-cover"
            />
            <div className="p-4 text-xs text-zinc-400">
              Located on the Rasipuram–Attur corridor in Namakkal District, well connected by road to Salem (25 km) and Namakkal (30 km).
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="obsidian-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h3 className="font-display text-2xl font-semibold text-white">
            Send a Direct Message
          </h3>
          <p className="mt-1 text-xs text-zinc-400">
            Messages are logged directly to the Institutional Admin Inbox.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 text-emerald-400" />
                <div>
                  <h4 className="font-display text-2xl font-semibold text-white">
                    Message Delivered
                  </h4>
                  <p className="mt-2 text-sm text-zinc-200">
                    Thank you, {submitted.sender_name}. Our administrative office will reply to{' '}
                    <span className="text-[#F3E5AB]">{submitted.sender_email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-4 rounded-xl bg-[#D4AF37] px-5 py-2 text-xs font-bold text-[#09090B]"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">Your Name *</label>
                  <input
                    required
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">Email *</label>
                  <input
                    required
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">Department / Desk</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  >
                    <option>General Enquiry</option>
                    <option>Admissions</option>
                    <option>Placements</option>
                    <option>Controller of Examinations</option>
                    <option>Hostel &amp; Transport</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">Subject *</label>
                <input
                  required
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we assist you?"
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your query in detail..."
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B58C28] px-6 py-3.5 text-sm font-bold text-[#09090B] transition hover:brightness-110 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
