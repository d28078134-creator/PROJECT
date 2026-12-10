export type ProgrammeLevel = 'UG' | 'PG' | 'Diploma' | 'Ph.D.';

export interface Course {
  id: string;
  name: string;
  level: ProgrammeLevel;
  duration: string;
  departmentId: string;
  departmentName: string;
  academy: string;
  eligibility: string;
  highlights: string[];
  intakeNote?: string;
}

export interface Department {
  id: string;
  name: string;
  academy: string;
  hodName: string;
  hodRole: string;
  established: string;
  dbtStar?: boolean;
  researchCenter?: boolean;
  overview: string;
  facilities: string[];
  coursesOffered: string[];
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  academy: string;
  qualification: string;
  specialization: string;
  email: string;
  isHod?: boolean;
  isDean?: boolean;
}

export type EnquiryStatus = 'Pending' | 'Under Review' | 'Shortlisted' | 'Contacted' | 'Enrolled';

export interface AdmissionEnquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city_district: string;
  level: ProgrammeLevel;
  department: string;
  programme: string;
  previous_qualification: string;
  marks_percentage: string;
  hostel_required: boolean;
  remarks?: string;
  status: EnquiryStatus;
  created_at: string;
}

export type MessageStatus = 'Unread' | 'Replied' | 'Archived';

export interface ContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  phone?: string;
  category: string;
  subject: string;
  message: string;
  status: MessageStatus;
  created_at: string;
}

export type NewsCategory = 'Academic' | 'Placement' | 'Achievement' | 'Cultural' | 'Research' | 'Notice';

export interface NewsEvent {
  id: string;
  title: string;
  category: NewsCategory;
  event_date: string;
  venue: string;
  summary: string;
  featured: boolean;
  created_at?: string;
}

export interface StudentSubject {
  code: string;
  title: string;
  credits: number;
  internalMarks: number;
  maxInternal: number;
  attendancePercent: number;
  faculty: string;
}

export interface StudentRecord {
  id: string;
  register_number: string;
  full_name: string;
  programme: string;
  department: string;
  semester: number;
  batch: string;
  attendance_percent: number;
  cgpa: number;
  mentor_name: string;
  fee_status: 'Paid' | 'Partial' | 'Pending';
  subjects: StudentSubject[];
  notices: { title: string; date: string; tag: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Laboratories' | 'Academic' | 'Events' | 'Library';
  image: string;
  caption: string;
}
