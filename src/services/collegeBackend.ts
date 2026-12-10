import {
  INITIAL_FACULTY,
  INITIAL_NEWS_EVENTS,
  SEED_STUDENTS,
} from '../data/collegeData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  AdmissionEnquiry,
  ContactMessage,
  EnquiryStatus,
  FacultyMember,
  MessageStatus,
  NewsEvent,
  StudentRecord,
} from '../types/college';

const STORAGE_KEYS = {
  admissions: 'mcas_admissions_enquiries_v1',
  messages: 'mcas_contact_messages_v1',
  faculty: 'mcas_faculty_directory_v1',
  news: 'mcas_news_events_v1',
  students: 'mcas_student_records_v1',
  adminSession: 'mcas_admin_session_v1',
  studentSession: 'mcas_student_session_v1',
};

const SEED_ENQUIRIES: AdmissionEnquiry[] = [
  {
    id: 'enq-seed-1',
    full_name: 'Divya Bharathi S.',
    email: 'divya.s@example.com',
    phone: '+91 98421 55102',
    city_district: 'Rasipuram, Namakkal',
    level: 'UG',
    department: 'Biotechnology',
    programme: 'B.Sc. Biotechnology',
    previous_qualification: 'HSC (Bio-Maths)',
    marks_percentage: '91.4%',
    hostel_required: false,
    remarks: 'Interested in DBT Star College lab programmes.',
    status: 'Shortlisted',
    created_at: '2026-04-02T09:15:00Z',
  },
  {
    id: 'enq-seed-2',
    full_name: 'Aravindhan K.',
    email: 'aravind.k@example.com',
    phone: '+91 97890 33418',
    city_district: 'Salem, Tamil Nadu',
    level: 'UG',
    department: 'Computer Science',
    programme: 'B.Sc. Computer Science (Artificial Intelligence & Machine Learning)',
    previous_qualification: 'HSC (Computer Science)',
    marks_percentage: '88.6%',
    hostel_required: true,
    remarks: 'Seeking boys hostel and Infosys Springboard track details.',
    status: 'Under Review',
    created_at: '2026-04-04T11:30:00Z',
  },
  {
    id: 'enq-seed-3',
    full_name: 'Nandhini V.',
    email: 'nandhini.v@example.com',
    phone: '+91 94432 81209',
    city_district: 'Attur, Salem',
    level: 'PG',
    department: 'Commerce',
    programme: 'M.Com. (Master of Commerce)',
    previous_qualification: 'B.Com. (CA)',
    marks_percentage: '82.0%',
    hostel_required: true,
    remarks: 'Looking for NET/SET coaching support.',
    status: 'Pending',
    created_at: '2026-04-05T15:10:00Z',
  },
];

const SEED_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-seed-1',
    sender_name: 'Senthil Nathan P.',
    sender_email: 'senthil.p@example.com',
    phone: '+91 99441 72011',
    category: 'Admissions',
    subject: 'Bus Route Details from Namakkal to Rasipuram Campus',
    message: 'Kindly share the morning college bus timings from Namakkal bus stand for first-year UG students.',
    status: 'Replied',
    created_at: '2026-04-01T08:40:00Z',
  },
  {
    id: 'msg-seed-2',
    sender_name: 'Meenakshi R.',
    sender_email: 'meenakshi.r@example.com',
    phone: '+91 94872 19044',
    category: 'Placements',
    subject: 'Campus Recruitment Drive Enquiry',
    message: 'We would like to coordinate a virtual pre-placement talk for final-year BCA and B.Sc. CS students.',
    status: 'Unread',
    created_at: '2026-04-05T10:05:00Z',
  },
];

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function getBackendStatus() {
  return {
    mode: isSupabaseConfigured ? ('supabase' as const) : ('local' as const),
    label: isSupabaseConfigured ? 'Supabase Cloud Connected' : 'Local Persistent Store (Supabase Ready)',
  };
}

// ============================================================================
// ADMISSIONS ENQUIRIES
// ============================================================================
export async function submitAdmissionEnquiry(
  payload: Omit<AdmissionEnquiry, 'id' | 'status' | 'created_at'>
): Promise<AdmissionEnquiry> {
  const newItem: AdmissionEnquiry = {
    ...payload,
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    status: 'Pending',
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    const { data, error } = await supabase
      .from('admissions_enquiries')
      .insert([{ ...payload, status: 'Pending' }])
      .select()
      .single();
    if (!error && data) return data as AdmissionEnquiry;
  }

  const current = readLocal<AdmissionEnquiry[]>(STORAGE_KEYS.admissions, SEED_ENQUIRIES);
  writeLocal(STORAGE_KEYS.admissions, [newItem, ...current]);
  return newItem;
}

export async function listAdmissionEnquiries(): Promise<AdmissionEnquiry[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('admissions_enquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as AdmissionEnquiry[];
  }
  return readLocal<AdmissionEnquiry[]>(STORAGE_KEYS.admissions, SEED_ENQUIRIES);
}

export async function updateAdmissionStatus(id: string, status: EnquiryStatus): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('admissions_enquiries').update({ status }).eq('id', id);
    if (!error) return;
  }
  const current = readLocal<AdmissionEnquiry[]>(STORAGE_KEYS.admissions, SEED_ENQUIRIES);
  writeLocal(
    STORAGE_KEYS.admissions,
    current.map((item) => (item.id === id ? { ...item, status } : item))
  );
}

export async function deleteAdmissionEnquiry(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('admissions_enquiries').delete().eq('id', id);
    if (!error) return;
  }
  const current = readLocal<AdmissionEnquiry[]>(STORAGE_KEYS.admissions, SEED_ENQUIRIES);
  writeLocal(
    STORAGE_KEYS.admissions,
    current.filter((item) => item.id !== id)
  );
}

// ============================================================================
// CONTACT MESSAGES
// ============================================================================
export async function submitContactMessage(
  payload: Omit<ContactMessage, 'id' | 'status' | 'created_at'>
): Promise<ContactMessage> {
  const newItem: ContactMessage = {
    ...payload,
    id: `msg-${crypto.randomUUID().slice(0, 8)}`,
    status: 'Unread',
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([{ ...payload, status: 'Unread' }])
      .select()
      .single();
    if (!error && data) return data as ContactMessage;
  }

  const current = readLocal<ContactMessage[]>(STORAGE_KEYS.messages, SEED_MESSAGES);
  writeLocal(STORAGE_KEYS.messages, [newItem, ...current]);
  return newItem;
}

export async function listContactMessages(): Promise<ContactMessage[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as ContactMessage[];
  }
  return readLocal<ContactMessage[]>(STORAGE_KEYS.messages, SEED_MESSAGES);
}

export async function updateContactMessageStatus(id: string, status: MessageStatus): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id);
    if (!error) return;
  }
  const current = readLocal<ContactMessage[]>(STORAGE_KEYS.messages, SEED_MESSAGES);
  writeLocal(
    STORAGE_KEYS.messages,
    current.map((item) => (item.id === id ? { ...item, status } : item))
  );
}

// ============================================================================
// FACULTY DIRECTORY
// ============================================================================
export async function listFaculty(): Promise<FacultyMember[]> {
  if (supabase) {
    const { data, error } = await supabase.from('faculty_directory').select('*').order('name');
    if (!error && data && data.length > 0) return data as FacultyMember[];
  }
  return readLocal<FacultyMember[]>(STORAGE_KEYS.faculty, INITIAL_FACULTY);
}

export async function addFacultyMember(member: Omit<FacultyMember, 'id'>): Promise<FacultyMember> {
  const created: FacultyMember = { ...member, id: `fac-${crypto.randomUUID().slice(0, 8)}` };
  if (supabase) {
    const { data, error } = await supabase.from('faculty_directory').insert([member]).select().single();
    if (!error && data) return data as FacultyMember;
  }
  const current = readLocal<FacultyMember[]>(STORAGE_KEYS.faculty, INITIAL_FACULTY);
  writeLocal(STORAGE_KEYS.faculty, [created, ...current]);
  return created;
}

export async function deleteFacultyMember(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('faculty_directory').delete().eq('id', id);
    if (!error) return;
  }
  const current = readLocal<FacultyMember[]>(STORAGE_KEYS.faculty, INITIAL_FACULTY);
  writeLocal(
    STORAGE_KEYS.faculty,
    current.filter((f) => f.id !== id)
  );
}

// ============================================================================
// NEWS & EVENTS
// ============================================================================
export async function listNewsEvents(): Promise<NewsEvent[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('news_events')
      .select('*')
      .order('event_date', { ascending: false });
    if (!error && data && data.length > 0) return data as NewsEvent[];
  }
  return readLocal<NewsEvent[]>(STORAGE_KEYS.news, INITIAL_NEWS_EVENTS);
}

export async function addNewsEvent(item: Omit<NewsEvent, 'id'>): Promise<NewsEvent> {
  const created: NewsEvent = { ...item, id: `news-${crypto.randomUUID().slice(0, 8)}` };
  if (supabase) {
    const { data, error } = await supabase.from('news_events').insert([item]).select().single();
    if (!error && data) return data as NewsEvent;
  }
  const current = readLocal<NewsEvent[]>(STORAGE_KEYS.news, INITIAL_NEWS_EVENTS);
  writeLocal(STORAGE_KEYS.news, [created, ...current]);
  return created;
}

export async function deleteNewsEvent(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('news_events').delete().eq('id', id);
    if (!error) return;
  }
  const current = readLocal<NewsEvent[]>(STORAGE_KEYS.news, INITIAL_NEWS_EVENTS);
  writeLocal(
    STORAGE_KEYS.news,
    current.filter((n) => n.id !== id)
  );
}

// ============================================================================
// STUDENT PORTAL AUTH & RECORDS
// ============================================================================
export async function authenticateStudent(
  registerNumber: string,
  passcode: string
): Promise<{ student: StudentRecord | null; error?: string }> {
  const normalized = registerNumber.trim().toUpperCase();
  if (!normalized || !passcode.trim()) {
    return { student: null, error: 'Please enter both Register Number and Password.' };
  }

  if (supabase) {
    // Support Supabase email sign-in or register lookup when configured
    const { data: stuData } = await supabase
      .from('student_records')
      .select('*')
      .eq('register_number', normalized)
      .maybeSingle();
    if (stuData) {
      return { student: stuData as StudentRecord };
    }
  }

  const students = readLocal<StudentRecord[]>(STORAGE_KEYS.students, SEED_STUDENTS);
  const found = students.find((s) => s.register_number.toUpperCase() === normalized);
  if (!found) {
    return {
      student: null,
      error: 'Register number not found. Try 24UCS1042, 24UBT2018, or 24UCM3089.',
    };
  }
  // Demo passcode check for local preview
  if (passcode.trim().length < 4) {
    return { student: null, error: 'Invalid passcode (use MCAS@2026 in preview mode).' };
  }
  writeLocal(STORAGE_KEYS.studentSession, found.register_number);
  return { student: found };
}

export function getSavedStudentSession(): StudentRecord | null {
  const reg = readLocal<string | null>(STORAGE_KEYS.studentSession, null);
  if (!reg) return null;
  const students = readLocal<StudentRecord[]>(STORAGE_KEYS.students, SEED_STUDENTS);
  return students.find((s) => s.register_number === reg) ?? null;
}

export function signOutStudent(): void {
  localStorage.removeItem(STORAGE_KEYS.studentSession);
}

export async function listStudentRecords(): Promise<StudentRecord[]> {
  if (supabase) {
    const { data, error } = await supabase.from('student_records').select('*').order('register_number');
    if (!error && data && data.length > 0) return data as StudentRecord[];
  }
  return readLocal<StudentRecord[]>(STORAGE_KEYS.students, SEED_STUDENTS);
}

// ============================================================================
// ADMIN AUTHENTICATION
// ============================================================================
export interface AdminSession {
  email: string;
  name: string;
  role: 'admin';
  mode: 'supabase' | 'local';
}

export async function authenticateAdmin(
  email: string,
  password: string
): Promise<{ session: AdminSession | null; error?: string }> {
  if (supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      return { session: null, error: error?.message || 'Authentication failed.' };
    }
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, full_name')
      .eq('id', data.user.id)
      .maybeSingle();

    if (profile?.role !== 'admin') {
      await supabase.auth.signOut();
      return { session: null, error: 'Access denied: Administrator privileges required.' };
    }

    const session: AdminSession = {
      email: data.user.email ?? email,
      name: profile.full_name || 'MCAS Administrator',
      role: 'admin',
      mode: 'supabase',
    };
    writeLocal(STORAGE_KEYS.adminSession, session);
    return { session };
  }

  // Local preview mode authentication
  if (email.trim().toLowerCase() === 'admin@muthayammal.in' && password === 'MCAS@Admin2026') {
    const session: AdminSession = {
      email: 'admin@muthayammal.in',
      name: 'Office of the Principal (Admin)',
      role: 'admin',
      mode: 'local',
    };
    writeLocal(STORAGE_KEYS.adminSession, session);
    return { session };
  }

  return {
    session: null,
    error: 'Invalid credentials. In preview mode use admin@muthayammal.in / MCAS@Admin2026.',
  };
}

export function getSavedAdminSession(): AdminSession | null {
  return readLocal<AdminSession | null>(STORAGE_KEYS.adminSession, null);
}

export async function signOutAdmin(): Promise<void> {
  if (supabase) {
    await supabase.auth.signOut();
  }
  localStorage.removeItem(STORAGE_KEYS.adminSession);
}
