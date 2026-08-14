import type { CodingKind, QuestionType } from "./question-types";

export type TestCase = {
  id: string;
  label: string;
  type: "PUBLIC" | "HIDDEN" | "EDGE" | "BOUNDARY" | "STRESS" | "TIME_LIMIT" | "MEMORY_LIMIT";
  input?: string;
  expected?: string;
  hidden: boolean;
  weight: number;
};

export type CodingMeta = {
  kind: CodingKind;
  title: string;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  examples: { input: string; output: string; explanation: string }[];
  functionSignature?: Record<string, string>;
  timeLimitMs: number;
  memoryLimitMb: number;
  allowedLanguages: string[];
  allowedLibraries: string[];
  restrictions: string[];
  starterCode: Record<string, string>;
  buggyCode?: string;
  expectedBehaviour?: string;
  schema?: { table: string; columns: string[]; rows: string[][] }[];
  testCases: TestCase[];
};

export type BaseQuestion = {
  id: string;
  n: number;
  type: QuestionType;
  topic: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  marks: number;
  negative?: number;
  limitSeconds: number;
  stem: string;
};

export type Question = BaseQuestion & {
  options?: string[];
  answerHint?: string;
  blanks?: number;
  unit?: string;
  passage?: string;
  subQuestions?: { stem: string; options?: string[] }[];
  pairsLeft?: string[];
  pairsRight?: string[];
  assertion?: string;
  reason?: string;
  table?: { columns: string[]; rows: string[][] };
  coding?: CodingMeta;
};

const PY_TWO_SUM = `def two_sum(nums, target):
    # your solution here
    return []


if __name__ == "__main__":
    nums = list(map(int, input().split()))
    target = int(input())
    print(two_sum(nums, target))
`;

const TWO_SUM: CodingMeta = {
  kind: "Function-Based",
  title: "Two Sum",
  statement:
    "Given an integer array nums and an integer target, return the indices of the two numbers such that they add up to target. Each input has exactly one solution and you may not use the same element twice.",
  inputFormat:
    "Line 1: space-separated integers representing nums.\nLine 2: a single integer target.",
  outputFormat: "A list with the two indices in ascending order, e.g. [0,1].",
  constraints: [
    "1 <= nums.length <= 10^5",
    "-10^9 <= nums[i] <= 10^9",
    "-10^9 <= target <= 10^9",
    "Exactly one valid answer exists",
  ],
  examples: [
    {
      input: "nums = [2,7,11,15]\ntarget = 9",
      output: "[0,1]",
      explanation: "nums[0] + nums[1] = 2 + 7 = 9, so the answer is [0,1].",
    },
    {
      input: "nums = [3,2,4]\ntarget = 6",
      output: "[1,2]",
      explanation: "nums[1] + nums[2] = 2 + 4 = 6.",
    },
  ],
  functionSignature: {
    Python: "def two_sum(nums: list[int], target: int) -> list[int]:",
    "C++": "vector<int> twoSum(vector<int>& nums, int target);",
    Java: "int[] twoSum(int[] nums, int target)",
    JavaScript: "function twoSum(nums, target) {}",
  },
  timeLimitMs: 1000,
  memoryLimitMb: 256,
  allowedLanguages: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  allowedLibraries: ["Standard library only", "Python: collections, math, heapq"],
  restrictions: [
    "No internet access from the sandbox",
    "No file system writes outside the scratch directory",
    "No subprocess creation",
    "Hidden test cases are never returned to the client",
  ],
  starterCode: {
    Python: PY_TWO_SUM,
    "C++": `#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    // your solution here\n    return {};\n}\n`,
    Java: `import java.util.*;\n\npublic class Main {\n    static int[] twoSum(int[] nums, int target) {\n        // your solution here\n        return new int[0];\n    }\n}\n`,
    C: `#include <stdio.h>\n\nint main(void) {\n    /* your solution here */\n    return 0;\n}\n`,
    JavaScript: `function twoSum(nums, target) {\n  // your solution here\n  return [];\n}\n`,
    TypeScript: `function twoSum(nums: number[], target: number): number[] {\n  // your solution here\n  return [];\n}\n`,
  },
  testCases: [
    { id: "TC-1", label: "Public test 1", type: "PUBLIC", input: "2 7 11 15\n9", expected: "[0,1]", hidden: false, weight: 1 },
    { id: "TC-2", label: "Public test 2", type: "PUBLIC", input: "3 2 4\n6", expected: "[1,2]", hidden: false, weight: 1 },
    { id: "TC-3", label: "Hidden test 1", type: "HIDDEN", hidden: true, weight: 2 },
    { id: "TC-4", label: "Hidden test 2 (edge)", type: "EDGE", hidden: true, weight: 2 },
    { id: "TC-5", label: "Hidden test 3 (stress 10^5)", type: "STRESS", hidden: true, weight: 3 },
  ],
};

const SQL_QUERY: CodingMeta = {
  kind: "SQL Query",
  title: "Top scoring candidates per exam",
  statement:
    "Write a query that returns the candidate_id, exam_code and score of the highest scoring candidate for every exam. Order the result by exam_code ascending.",
  inputFormat: "Read from the sandbox tables described in the schema viewer.",
  outputFormat: "Columns: candidate_id, exam_code, score",
  constraints: ["Read-only sandbox schema", "Query must complete within 1000 ms", "No DDL or DML statements"],
  examples: [
    {
      input: "attempts table with 6 rows",
      output: "CAND-0181 | CS204 | 92\nCAND-0202 | CS221 | 88",
      explanation: "One row per exam, the maximum score for that exam.",
    },
  ],
  timeLimitMs: 1000,
  memoryLimitMb: 128,
  allowedLanguages: ["SQL"],
  allowedLibraries: ["PostgreSQL 16 built-in functions"],
  restrictions: [
    "DROP, ALTER, DELETE, UPDATE, INSERT and GRANT are blocked",
    "Only the temporary sandbox schema is reachable",
    "No access to application or production tables",
  ],
  starterCode: { SQL: "-- write your query here\nSELECT\nFROM attempts;\n" },
  schema: [
    {
      table: "attempts",
      columns: ["id", "candidate_id", "exam_code", "score"],
      rows: [
        ["1", "CAND-0181", "CS204", "92"],
        ["2", "CAND-0194", "CS204", "81"],
        ["3", "CAND-0202", "CS221", "88"],
      ],
    },
    {
      table: "candidates",
      columns: ["candidate_id", "programme", "year"],
      rows: [
        ["CAND-0181", "CSE", "2"],
        ["CAND-0194", "CSE", "2"],
      ],
    },
  ],
  testCases: [
    { id: "TC-1", label: "Public result set", type: "PUBLIC", input: "sandbox seed", expected: "2 rows", hidden: false, weight: 1 },
    { id: "TC-2", label: "Hidden result set", type: "HIDDEN", hidden: true, weight: 2 },
  ],
};

const DEBUG_QUESTION: CodingMeta = {
  kind: "Debugging",
  title: "Fix the factorial function",
  statement:
    "The function below should return the factorial of n for n >= 0, but it fails for some inputs. Identify and fix the defects without changing the function signature.",
  inputFormat: "A single integer n.",
  outputFormat: "The factorial of n.",
  constraints: ["0 <= n <= 20", "Must return 1 for n = 0"],
  examples: [
    { input: "5", output: "120", explanation: "5! = 120." },
    { input: "0", output: "1", explanation: "By definition 0! = 1." },
  ],
  expectedBehaviour: "factorial(0) == 1, factorial(5) == 120, no recursion error for n = 20.",
  buggyCode: `def factorial(n):
    result = 0            # bug: wrong initial value
    for i in range(1, n): # bug: excludes n
        result *= i
    return result
`,
  timeLimitMs: 1000,
  memoryLimitMb: 128,
  allowedLanguages: ["Python"],
  allowedLibraries: ["Standard library only"],
  restrictions: ["Signature must stay factorial(n)", "No imports required"],
  starterCode: {
    Python: `def factorial(n):
    result = 0            # bug: wrong initial value
    for i in range(1, n): # bug: excludes n
        result *= i
    return result


print(factorial(int(input())))
`,
  },
  testCases: [
    { id: "TC-1", label: "Public test 1", type: "PUBLIC", input: "5", expected: "120", hidden: false, weight: 1 },
    { id: "TC-2", label: "Public test 2", type: "BOUNDARY", input: "0", expected: "1", hidden: false, weight: 1 },
    { id: "TC-3", label: "Hidden test 1", type: "HIDDEN", hidden: true, weight: 2 },
  ],
};

export const EXAM_QUESTIONS: Question[] = [
  {
    id: "Q-90211",
    n: 1,
    type: "MCQ",
    topic: "Operating systems",
    difficulty: "EASY",
    marks: 1,
    negative: 0.25,
    limitSeconds: 90,
    stem: "Which page-replacement policy is provably optimal but unimplementable in practice?",
    options: ["FIFO", "LRU", "Belady's OPT", "Clock"],
  },
  {
    id: "Q-90244",
    n: 2,
    type: "MULTI_SELECT",
    topic: "Sorting",
    difficulty: "MEDIUM",
    marks: 2,
    limitSeconds: 120,
    stem: "Select every algorithm with O(n log n) average-case time complexity.",
    options: ["Quick sort", "Bubble sort", "Merge sort", "Heap sort", "Counting sort"],
  },
  {
    id: "Q-90248",
    n: 3,
    type: "TRUE_FALSE",
    topic: "Networks",
    difficulty: "EASY",
    marks: 1,
    limitSeconds: 45,
    stem: "TCP guarantees in-order delivery of bytes to the receiving application.",
  },
  {
    id: "Q-90255",
    n: 4,
    type: "FILL_BLANK",
    topic: "Databases",
    difficulty: "EASY",
    marks: 2,
    limitSeconds: 60,
    stem: "In a relational database, a ____ key uniquely identifies each row, while a ____ key references another table.",
    blanks: 2,
  },
  {
    id: "Q-90317",
    n: 5,
    type: "SHORT_ANSWER",
    topic: "Complexity",
    difficulty: "MEDIUM",
    marks: 3,
    limitSeconds: 180,
    stem: "Define amortised analysis in one or two sentences.",
  },
  {
    id: "Q-90402",
    n: 6,
    type: "ESSAY",
    topic: "Concurrency",
    difficulty: "HARD",
    marks: 10,
    limitSeconds: 900,
    stem: "Critically compare lock-based and lock-free concurrency for a shared queue. Address correctness, throughput under contention and engineering cost.",
  },
  {
    id: "Q-90410",
    n: 7,
    type: "CASE_STUDY",
    topic: "System design",
    difficulty: "HARD",
    marks: 12,
    limitSeconds: 1200,
    passage:
      "A university runs 12,000 concurrent online examinations. During a peak window the platform reports 40% slower answer autosaves, elevated database CPU and a spike in retry traffic from the proctoring service. No data was lost, but 200 candidates saw a session warning banner.",
    stem: "Analyse the incident and answer the sub-questions below.",
    subQuestions: [
      { stem: "Identify the two most likely bottlenecks and justify your reasoning." },
      { stem: "Propose an immediate mitigation and a permanent fix." },
    ],
  },
  {
    id: "Q-90415",
    n: 8,
    type: "SCENARIO",
    topic: "Security",
    difficulty: "MEDIUM",
    marks: 6,
    limitSeconds: 600,
    passage:
      "A candidate's webcam feed drops for 40 seconds. Immediately afterwards the risk engine records a clipboard paste event and a fullscreen exit.",
    stem: "As the proctor, describe the sequence of actions you would take and explain why no single signal alone proves malpractice.",
  },
  {
    id: "Q-90421",
    n: 9,
    type: "NUMERICAL",
    topic: "Aptitude",
    difficulty: "MEDIUM",
    marks: 2,
    limitSeconds: 120,
    stem: "A process makes 1,200 memory references with a 4% page-fault rate. If each fault costs 8 ms and a hit costs 100 ns, what is the effective access time in milliseconds (2 decimal places)?",
    unit: "ms",
  },
  {
    id: "Q-90430",
    n: 10,
    type: "LOGICAL_REASONING",
    topic: "Reasoning",
    difficulty: "MEDIUM",
    marks: 2,
    limitSeconds: 90,
    stem: "All servers in cluster A are virtualised. Some virtualised servers are GPU-enabled. Which conclusion necessarily follows?",
    options: [
      "All servers in cluster A are GPU-enabled",
      "Some servers in cluster A may be GPU-enabled",
      "No server in cluster A is GPU-enabled",
      "All GPU-enabled servers are in cluster A",
    ],
  },
  {
    id: "Q-90455",
    n: 11,
    type: "CODING",
    topic: "Hashing",
    difficulty: "MEDIUM",
    marks: 15,
    limitSeconds: 1800,
    stem: "Two Sum — return the indices of the two numbers adding up to the target.",
    coding: TWO_SUM,
  },
  {
    id: "Q-90466",
    n: 12,
    type: "SQL",
    topic: "SQL",
    difficulty: "MEDIUM",
    marks: 10,
    limitSeconds: 900,
    stem: "Write a query returning the top scoring candidate per exam.",
    coding: SQL_QUERY,
  },
  {
    id: "Q-90472",
    n: 13,
    type: "DEBUGGING",
    topic: "Debugging",
    difficulty: "EASY",
    marks: 8,
    limitSeconds: 600,
    stem: "Fix the factorial function so that every stated behaviour holds.",
    coding: DEBUG_QUESTION,
  },
  {
    id: "Q-90480",
    n: 14,
    type: "OUTPUT_PREDICTION",
    topic: "Python semantics",
    difficulty: "MEDIUM",
    marks: 2,
    limitSeconds: 90,
    stem: "What does this program print?\n\na = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a), len(b))",
    options: ["3 4", "4 4", "3 3", "TypeError"],
  },
  {
    id: "Q-90488",
    n: 15,
    type: "MATCHING",
    topic: "Data structures",
    difficulty: "EASY",
    marks: 4,
    limitSeconds: 180,
    stem: "Match each data structure with its characteristic operation cost.",
    pairsLeft: ["Hash table (average)", "Balanced BST", "Array index access", "Linked list search"],
    pairsRight: ["O(1)", "O(log n)", "O(n)", "O(1) amortised"],
  },
  {
    id: "Q-90494",
    n: 16,
    type: "ASSERTION_REASON",
    topic: "Operating systems",
    difficulty: "MEDIUM",
    marks: 2,
    limitSeconds: 120,
    stem: "Choose the correct option about the assertion and the reason.",
    assertion: "Thrashing reduces CPU utilisation.",
    reason: "When too many processes compete for frames, the system spends most of its time servicing page faults.",
    options: [
      "Both A and R are true and R correctly explains A",
      "Both A and R are true but R does not explain A",
      "A is true, R is false",
      "A is false, R is true",
    ],
  },
  {
    id: "Q-90499",
    n: 17,
    type: "DATA_INTERPRETATION",
    topic: "Analytics",
    difficulty: "MEDIUM",
    marks: 5,
    limitSeconds: 300,
    stem: "Using the table below, state which exam has the highest pass rate and quantify the difference against the lowest.",
    table: {
      columns: ["Exam", "Appeared", "Passed", "Mean score"],
      rows: [
        ["CS204", "412", "388", "78.4"],
        ["CS212", "402", "301", "62.1"],
        ["CS221", "180", "171", "81.9"],
        ["CS231", "455", "342", "70.5"],
      ],
    },
  },
];

export type Submission = {
  id: string;
  language: string;
  at: string;
  passed: number;
  total: number;
  timeMs: number;
  memoryMb: number;
  status: "ACCEPTED" | "PARTIAL" | "WRONG_ANSWER" | "COMPILE_ERROR" | "TIMEOUT";
};

export const SEED_SUBMISSIONS: Submission[] = [
  { id: "SUB-88214", language: "Python", at: "14 Aug 09:42:11", passed: 3, total: 5, timeMs: 412, memoryMb: 44, status: "PARTIAL" },
  { id: "SUB-88198", language: "Python", at: "14 Aug 09:31:04", passed: 0, total: 5, timeMs: 0, memoryMb: 0, status: "COMPILE_ERROR" },
];
