/**
 * The full question-type taxonomy supported by the platform.
 * The platform is NOT coding-only: coding is one of seventeen types and every
 * examination declares which types it allows.
 */
export type QuestionType =
  | "MCQ"
  | "MULTI_SELECT"
  | "TRUE_FALSE"
  | "FILL_BLANK"
  | "SHORT_ANSWER"
  | "ESSAY"
  | "CASE_STUDY"
  | "SCENARIO"
  | "NUMERICAL"
  | "LOGICAL_REASONING"
  | "CODING"
  | "SQL"
  | "DEBUGGING"
  | "OUTPUT_PREDICTION"
  | "MATCHING"
  | "ASSERTION_REASON"
  | "DATA_INTERPRETATION";

export const QUESTION_TYPES: QuestionType[] = [
  "MCQ",
  "MULTI_SELECT",
  "TRUE_FALSE",
  "FILL_BLANK",
  "SHORT_ANSWER",
  "ESSAY",
  "CASE_STUDY",
  "SCENARIO",
  "NUMERICAL",
  "LOGICAL_REASONING",
  "CODING",
  "SQL",
  "DEBUGGING",
  "OUTPUT_PREDICTION",
  "MATCHING",
  "ASSERTION_REASON",
  "DATA_INTERPRETATION",
];

export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  MCQ: "MCQ",
  MULTI_SELECT: "Multiple select",
  TRUE_FALSE: "True / False",
  FILL_BLANK: "Fill in the blank",
  SHORT_ANSWER: "Short answer",
  ESSAY: "Descriptive / Essay",
  CASE_STUDY: "Case study",
  SCENARIO: "Scenario-based",
  NUMERICAL: "Numerical / Aptitude",
  LOGICAL_REASONING: "Logical reasoning",
  CODING: "Coding / Programming",
  SQL: "SQL query",
  DEBUGGING: "Debugging",
  OUTPUT_PREDICTION: "Output prediction",
  MATCHING: "Match the following",
  ASSERTION_REASON: "Assertion and reason",
  DATA_INTERPRETATION: "Data interpretation",
};

export const QUESTION_TYPE_GROUP: Record<QuestionType, "Objective" | "Written" | "Analytical" | "Technical"> = {
  MCQ: "Objective",
  MULTI_SELECT: "Objective",
  TRUE_FALSE: "Objective",
  FILL_BLANK: "Objective",
  MATCHING: "Objective",
  ASSERTION_REASON: "Objective",
  SHORT_ANSWER: "Written",
  ESSAY: "Written",
  CASE_STUDY: "Written",
  SCENARIO: "Written",
  NUMERICAL: "Analytical",
  LOGICAL_REASONING: "Analytical",
  DATA_INTERPRETATION: "Analytical",
  CODING: "Technical",
  SQL: "Technical",
  DEBUGGING: "Technical",
  OUTPUT_PREDICTION: "Technical",
};

export const GRADING_MODE: Record<QuestionType, "AUTO" | "MANUAL" | "HYBRID"> = {
  MCQ: "AUTO",
  MULTI_SELECT: "AUTO",
  TRUE_FALSE: "AUTO",
  FILL_BLANK: "AUTO",
  MATCHING: "AUTO",
  ASSERTION_REASON: "AUTO",
  NUMERICAL: "AUTO",
  LOGICAL_REASONING: "AUTO",
  OUTPUT_PREDICTION: "AUTO",
  SHORT_ANSWER: "HYBRID",
  DATA_INTERPRETATION: "HYBRID",
  ESSAY: "MANUAL",
  CASE_STUDY: "MANUAL",
  SCENARIO: "MANUAL",
  CODING: "AUTO",
  SQL: "AUTO",
  DEBUGGING: "AUTO",
};

/** Coding sub-types the author picks when creating a programming item. */
export const CODING_KINDS = [
  "Standard Input/Output",
  "Function-Based",
  "Debugging",
  "Code Completion",
  "Predict Output",
  "Fix the Code",
  "SQL Query",
  "Algorithm Implementation",
  "Data Structures",
  "Competitive Programming",
] as const;

export type CodingKind = (typeof CODING_KINDS)[number];

export const LANGUAGE_CATALOG = [
  { name: "C", monaco: "c", version: "GCC 14 (C17)", time: 1000, mem: 256, enabled: true },
  { name: "C++", monaco: "cpp", version: "GCC 14 (C++20)", time: 1000, mem: 256, enabled: true },
  { name: "Java", monaco: "java", version: "OpenJDK 21 LTS", time: 3000, mem: 512, enabled: true },
  { name: "Python", monaco: "python", version: "CPython 3.12", time: 2000, mem: 256, enabled: true },
  { name: "JavaScript", monaco: "javascript", version: "Node 22", time: 2000, mem: 256, enabled: true },
  { name: "TypeScript", monaco: "typescript", version: "TS 5.6 / Node 22", time: 2000, mem: 256, enabled: true },
  { name: "SQL", monaco: "sql", version: "PostgreSQL 16 (read-only sandbox)", time: 1000, mem: 128, enabled: true },
];

export type LanguageName = string;

export function monacoLanguage(name: string) {
  return LANGUAGE_CATALOG.find((l) => l.name === name)?.monaco ?? "plaintext";
}
