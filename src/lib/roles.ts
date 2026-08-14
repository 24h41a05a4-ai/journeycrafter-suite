export type Role = "STUDENT" | "FACULTY" | "PROCTOR" | "ADMIN";

export const ROLES: Role[] = ["STUDENT", "FACULTY", "PROCTOR", "ADMIN"];

export const ROLE_LABELS: Record<Role, string> = {
  STUDENT: "Student / Candidate",
  FACULTY: "Faculty / Examiner",
  PROCTOR: "Proctor",
  ADMIN: "Administrator",
};

export const ROLE_SHORT: Record<Role, string> = {
  STUDENT: "Student",
  FACULTY: "Faculty",
  PROCTOR: "Proctor",
  ADMIN: "Admin",
};

/** What each role is responsible for, after consolidating to four roles. */
export const ROLE_TASKS: Record<Role, string[]> = {
  STUDENT: [
    "Take scheduled examinations in the secure session",
    "Answer every supported question type, including coding and SQL",
    "Track attempts, autosaved answers and published results",
    "Manage profile, MFA and device trust",
  ],
  FACULTY: [
    "Author and version questions across all 17 question types",
    "Build examinations and choose which question types are allowed",
    "Configure allowed languages, time and memory limits for coding items",
    "Grade descriptive answers, review coding submissions and publish result sheets",
  ],
  PROCTOR: [
    "Monitor live candidates and session telemetry",
    "Review AI-raised integrity signals and adjudicate incidents",
    "Lock, pause or resume a session when required",
    "Escalate confirmed malpractice cases to administration",
  ],
  ADMIN: [
    "Manage accounts, role assignment and MFA enrolment",
    "Approve exam and result publication requests",
    "Enable or disable programming languages and execution limits",
    "Review platform analytics and the immutable audit trail",
  ],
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
  { to: "/app/approvals", label: "Approvals", icon: "check" },
  { to: "/app/analytics", label: "Analytics", icon: "chart" },
  { to: "/app/audit", label: "Audit Trail", icon: "scroll" },
  { to: "/app/settings", label: "Platform Settings", icon: "settings" },
  { to: "/app/profile", label: "Profile & Security", icon: "shield" },
];

export const ROLE_NAV: Record<Role, NavItem[]> = {
  STUDENT: STUDENT_NAV,
  FACULTY: FACULTY_NAV,
  PROCTOR: PROCTOR_NAV,
  ADMIN: ADMIN_NAV,
};

export const DEMO_ACCOUNTS: { email: string; name: string; role: Role; id: string }[] = [
  { email: "student@ztap.edu", name: "N. Sriram Teja", role: "STUDENT", id: "24H41A05A4" },
  { email: "faculty@ztap.edu", name: "Dr. K. Raghav", role: "FACULTY", id: "FAC-2291" },
  { email: "proctor@ztap.edu", name: "S. Fernandes", role: "PROCTOR", id: "PRC-0077" },
  { email: "admin@ztap.edu", name: "A. Deshmukh", role: "ADMIN", id: "ADM-0001" },
];
