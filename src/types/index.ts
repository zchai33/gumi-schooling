export type UserRole = 'admin' | 'tutor';
export type EmploymentType = 'contract' | 'intern'; // Pembeda Tutor Kontrak vs Magang
export type Gender = 'male' | 'female'; // Jenis Kelamin (Auto Mr. / Ms.)

export interface User {
  id: string;
  username: string;
  name: string;       // Nama Panggilan / Nama Tampilan
  fullName?: string;  // Nama Lengkap Resmi
  gender?: Gender;    // 'male' -> Mr. | 'female' -> Ms.
  role: UserRole;
  employmentType?: EmploymentType; // Default 'contract'
  password?: string;
  phone?: string;
  address?: string;
  birthDate?: string;
  institution?: string;
  status?: 'active' | 'inactive';
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  role: UserRole;
  action: 'LOGIN' | 'LOGOUT' | 'CREATE_MEETING' | 'UPDATE_RATES' | 'UPDATE_PAYROLL';
  details: string;
  timestamp: string;
}

export type ClassType =
  | 'Kids-A'
  | 'Kids-B'
  | 'SPL-A'
  | 'SPL-B'
  | 'Group'
  | 'Test Prep-A'
  | 'Test Prep-B'
  | 'Social Banjar/Panti'
  | 'Free Trial'
  | 'Assist';

export type LDRZone = 'none' | 'ldr_10' | 'ldr_15' | 'ldr_20' | 'panti_klungkung';

export interface FeeStructure {
  baseFees: Record<ClassType, number>;
  ldrBonus: {
    ldr_10: number;
    ldr_15: number;
    ldr_20: number;
    panti_klungkung: number;
  };
}

export interface RateConfig {
  contract: FeeStructure; // Ketentuan tarif tutor kontrak
  intern: FeeStructure;   // Ketentuan tarif tutor magang (3 bulan)
  standardBonus: {
    videoPerItem: number;
    reportPerStudent: number;
    fnmPerClosing: number;
  };
  standardDeductions: {
    sukaDuka: number;
    lateAttendance: number;
    violationOJL_GC: number;
    lateVideo: number;
    suddenLeave: number;
  };
}

export interface Classroom {
  id: string;
  name: string;
  type: ClassType;
  students: string[];
  totalMeetings: number;
  ldrZone: LDRZone;
  status: 'active' | 'completed';
}

export interface Meeting {
  id: string;
  classroomId: string;
  meetingNumber: number;
  tutorId: string;
  tutorName: string;
  date: string;
  lesson: string;
  notes?: string;
  isLocked: boolean;
  ldrZoneSnapshot?: LDRZone | string;
  hasVideoClaim?: boolean;
  videoUrl?: string;
  isSentToParent?: boolean;
}

export interface FreeTrial {
  id: string;
  studentName: string;
  tutorId: string;
  tutorName: string;
  date: string;
  lesson: string;
  status: 'completed' | 'pending';
  notes?: string;
  videoUrl?: string;
  isSentToParent?: boolean;
}

export interface MonthlyAdjustment {
  id: string;
  tutorId: string;
  month: string;
  videoCount: number;
  reportCount: number;
  fnmCount: number;
  customBonusNominal: number;
  customBonusNote: string;
  applySukaDuka: boolean;
  lateAttendanceCount: number;
  violationCount: number;
  lateVideoCount: number;
  suddenLeaveCount: number;
  customDeductionNominal: number;
  customDeductionNote: string;
}