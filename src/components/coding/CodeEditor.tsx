import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { monacoLanguage } from "@/lib/question-types";

const Monaco = lazy(() => import("./MonacoSurface"));

function Skeleton() {
  return (
    <div className="grid h-[420px] place-items-center rounded-xl border border-border bg-surface">
      <p className="label-mono">Loading secure editor…</p>
    </div>
  );
}

export function CodeEditor({
  code,
  language,
  onChange,
  readOnly,
}: {
  code: string;
  language: string;
  onChange: (next: string) => void;
  readOnly?: boolean | undefined;
}) {
  return (
    <ClientOnly fallback={<Skeleton />}>
      <Suspense fallback={<Skeleton />}>
        <Monaco
          code={code}
          monacoLang={monacoLanguage(language)}
          onChange={onChange}
          readOnly={readOnly ?? false}
        />
      </Suspense>
    </ClientOnly>
  );
}
