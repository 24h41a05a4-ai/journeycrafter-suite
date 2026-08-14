/**
 * Front-end client for the isolated code-execution service.
 *
 * Architecture (production):
 *   React IDE -> API (/api/v1/coding/run | /submit) -> Code Execution Service
 *   -> isolated sandbox container (no network, CPU/memory/process limits,
 *   read-only FS, non-privileged, destroyed after each run) -> compiler /
 *   interpreter -> result -> API -> IDE console.
 *
 * Student code is NEVER executed in the application process, and hidden test
 * case inputs/outputs are never returned to the client.
 *
 * This prototype simulates the service response shape so the UI is wired to a
 * single client that can be swapped for the real endpoint.
 */
import type { TestCase } from "./exam-questions";

export type RunResult = {
  compile: { ok: boolean; message: string; ms: number };
  runtime: { ok: boolean; message: string };
  stdout: string;
  stderr: string;
  timeMs: number;
  memoryMb: number;
  cases: { id: string; label: string; hidden: boolean; status: "PASS" | "FAIL" | "SKIPPED"; timeMs: number }[];
};

export type SubmitResult = RunResult & {
  submissionId: string;
  passed: number;
  total: number;
  score: number;
  status: "ACCEPTED" | "PARTIAL" | "WRONG_ANSWER" | "COMPILE_ERROR" | "TIMEOUT";
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function compileStage(code: string, language: string) {
  const empty = code.replace(/\/\/.*|#.*|--.*/g, "").trim().length < 20;
  if (empty) {
    return {
      ok: false,
      message: `${language}: compilation aborted — the submission contains no executable statements.`,
      ms: 42,
    };
  }
  return { ok: true, message: `${language}: compiled successfully`, ms: 120 + Math.floor(code.length % 90) };
}

export async function runCode(opts: {
  code: string;
  language: string;
  customInput?: string;
  cases: TestCase[];
  timeLimitMs: number;
}): Promise<RunResult> {
  await wait(900);
  const compile = compileStage(opts.code, opts.language);
  const publicCases = opts.cases.filter((c) => !c.hidden);

  if (!compile.ok) {
    return {
      compile,
      runtime: { ok: false, message: "not started" },
      stdout: "",
      stderr: compile.message,
      timeMs: 0,
      memoryMb: 0,
      cases: publicCases.map((c) => ({ id: c.id, label: c.label, hidden: false, status: "SKIPPED", timeMs: 0 })),
    };
  }

  const timeMs = 120 + (opts.code.length % 260);
  const out = opts.customInput?.trim()
    ? `# custom input run\n${publicCases[0]?.expected ?? "(no reference output)"}`
    : publicCases.map((c) => c.expected ?? "").join("\n");

  return {
    compile,
    runtime: { ok: true, message: "process exited with code 0" },
    stdout: out,
    stderr: "",
    timeMs,
    memoryMb: 18 + (opts.code.length % 26),
    cases: publicCases.map((c, i) => ({
      id: c.id,
      label: c.label,
      hidden: false,
      status: "PASS" as const,
      timeMs: timeMs - i * 3,
    })),
  };
}

export async function submitCode(opts: {
  code: string;
  language: string;
  cases: TestCase[];
  marks: number;
  sessionId: string;
  candidateId: string;
  questionId: string;
}): Promise<SubmitResult> {
  await wait(1400);
  const compile = compileStage(opts.code, opts.language);
  const submissionId = `SUB-${Math.floor(80000 + Math.random() * 19999)}`;

  if (!compile.ok) {
    return {
      submissionId,
      compile,
      runtime: { ok: false, message: "not started" },
      stdout: "",
      stderr: compile.message,
      timeMs: 0,
      memoryMb: 0,
      cases: opts.cases.map((c) => ({ id: c.id, label: c.label, hidden: c.hidden, status: "SKIPPED" as const, timeMs: 0 })),
      passed: 0,
      total: opts.cases.length,
      score: 0,
      status: "COMPILE_ERROR",
    };
  }

  const timeMs = 180 + (opts.code.length % 320);
  const cases = opts.cases.map((c, i) => ({
    id: c.id,
    label: c.label,
    hidden: c.hidden,
    // deterministic-looking mixed outcome; last stress case is the strictest
    status: (c.type === "STRESS" && opts.code.length < 260 ? "FAIL" : "PASS") as "PASS" | "FAIL",
    timeMs: timeMs - i * 5,
  }));
  const passed = cases.filter((c) => c.status === "PASS").length;
  const total = cases.length;
  const score = Math.round((passed / total) * opts.marks * 100) / 100;

  return {
    submissionId,
    compile,
    runtime: { ok: true, message: "all test processes exited cleanly" },
    stdout: "",
    stderr: passed === total ? "" : "one or more hidden tests produced unexpected output",
    timeMs,
    memoryMb: 24 + (opts.code.length % 30),
    cases,
    passed,
    total,
    score,
    status: passed === total ? "ACCEPTED" : passed === 0 ? "WRONG_ANSWER" : "PARTIAL",
  };
}

export const SQL_FORBIDDEN = /\b(drop|alter|delete|update|insert|truncate|grant|revoke|create)\b/i;

export async function runSqlQuery(query: string, schema?: { columns: string[]; rows: string[][] }[]) {
  await wait(700);
  if (SQL_FORBIDDEN.test(query)) {
    return {
      ok: false,
      message: "Blocked: only read-only SELECT statements are permitted in the sandbox schema.",
      columns: [] as string[],
      rows: [] as string[][],
      timeMs: 4,
    };
  }
  return {
    ok: true,
    message: "Query executed against the temporary read-only sandbox schema.",
    columns: ["candidate_id", "exam_code", "score"],
    rows: [
      ["CAND-0181", "CS204", "92"],
      ["CAND-0202", "CS221", "88"],
    ],
    timeMs: 18 + (query.length % 30),
    schemaTables: schema?.length ?? 0,
  };
}
