export type Role =
  | "STUDENT"
  | "FACULTY"
  | "EXAMINER"
  | "PROCTOR"
  | "ADMIN"
  | "CONTROLLER"
  | "AUDITOR";

export const ROLE_LABELS: Record<Role, string> = {
  STUDENT: "Student / Candidate",
  FACULTY: "Faculty / Question Author",
  EXAMINER: "Examiner / Grader",
  PROCTOR: "Proctor",
  ADMIN: "Administrator",
  CONTROLLER: "Examination Controller",
  AUDITOR: "Auditor",
};

export const ROLE_SHORT: Record<Role, string> = {
  STUDENT: "Student",
  FACULTY: "Faculty",
  EXAMINER: "Examiner",
  PROCTOR: "Proctor",
  ADMIN: "Admin",
  CONTROLLER: "Controller",
  AUDITOR: "Auditor",
};

export type NavItem = { to: string; label: string; icon: string };

const STUDENT_NAV: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: "gauge" },
  { to: "/app/exams", label: "My Exams", icon: "calendar" },
  { to: "/app/results", label: "Results", icon: "award" },
  { to: "/app/profile", label: "Profile & Security", icon: "shield" },
];

const FACULTY_NAV: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: "gauge" },
  { to: "/app/questions", label: "Question Bank", icon: "database" },
  { to: "/app/exam-builder", label: "Exam Builder", icon: "layers" },
  { to: "/app/profile", label: "Profile & Security", icon: "shield" },
];

const EXAMINER_NAV: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: "gauge" },
  { to: "/app/grading", label: "Grading Queue", icon: "pen" },
  { to: "/app/results", label: "Result Sheets", icon: "award" },
  { to: "/app/profile", label: "Profile & Security", icon: "shield" },
];

const PROCTOR_NAV: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: "gauge" },
  { to: "/app/proctoring", label: "Live Monitoring", icon: "video" },
  { to: "/app/incidents", label: "Incident Review", icon: "alert" },
  { to: "/app/profile", label: "Profile & Security", icon: "shield" },
];

const ADMIN_NAV: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: "gauge" },
  { to: "/app/users", label: "Users & Roles", icon: "users" },
  { to: "/app/settings", label: "Platform Settings", icon: "settings" },
  { to: "/app/audit", label: "Audit Trail", icon: "scroll" },
  { to: "/app/profile", label: "Profile & Security", icon: "shield" },
];

const CONTROLLER_NAV: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: "gauge" },
  { to: "/app/approvals", label: "Approvals", icon: "check" },
  { to: "/app/analytics", label: "Exam Analytics", icon: "chart" },
  { to: "/app/incidents", label: "Malpractice Cases", icon: "alert" },
  { to: "/app/profile", label: "Profile & Security", icon: "shield" },
];

const AUDITOR_NAV: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: "gauge" },
  { to: "/app/audit", label: "Audit Trail", icon: "scroll" },
  { to: "/app/analytics", label: "Integrity Analytics", icon: "chart" },
  { to: "/app/profile", label: "Profile & Security", icon: "shield" },
];

export const ROLE_NAV: Record<Role, NavItem[]> = {
  STUDENT: STUDENT_NAV,
  FACULTY: FACULTY_NAV,
  EXAMINER: EXAMINER_NAV,
  PROCTOR: PROCTOR_NAV,
  ADMIN: ADMIN_NAV,
  CONTROLLER: CONTROLLER_NAV,
  AUDITOR: AUDITOR_NAV,
};

export const DEMO_ACCOUNTS: { email: string; name: string; role: Role; id: string }[] = [
  { email: "student@ztap.edu", name: "N. Sriram Teja", role: "STUDENT", id: "24H41A05A4" },
  { email: "faculty@ztap.edu", name: "Dr. K. Raghav", role: "FACULTY", id: "FAC-2291" },
  { email: "examiner@ztap.edu", name: "Prof. M. Iyer", role: "EXAMINER", id: "EXM-1043" },
  { email: "proctor@ztap.edu", name: "S. Fernandes", role: "PROCTOR", id: "PRC-0077" },
  { email: "admin@ztap.edu", name: "A. Deshmukh", role: "ADMIN", id: "ADM-0001" },
  { email: "controller@ztap.edu", name: "Dr. V. Nair", role: "CONTROLLER", id: "CTL-0009" },
  { email: "auditor@ztap.edu", name: "R. Banerjee", role: "AUDITOR", id: "AUD-0312" },
];
