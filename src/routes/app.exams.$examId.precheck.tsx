import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Camera, Mic, MonitorCheck, Wifi, IdCard, Lock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { EXAMS } from "@/lib/mock-data";
import { PageHeader, Panel, Tag } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/exams/$examId/precheck")({
  head: () => ({
    meta: [
      { title: "Exam pre-check — ZTAP" },
      {
        name: "description",
        content: "Device, camera, microphone, network and identity verification before the secure exam session starts.",
      },
      { property: "og:title", content: "Exam pre-check — ZTAP" },
      { property: "og:description", content: "Verify device, identity and environment before your exam." },
    ],
  }),
  component: PreCheck,
});

const CHECKS = [
  { icon: Camera, label: "Camera stream", detail: "720p @ 30fps · face detected", ok: true },
  { icon: Mic, label: "Microphone", detail: "Ambient noise 32 dB", ok: true },
  { icon: Wifi, label: "Network stability", detail: "18 ms RTT · 0% loss", ok: true },
  { icon: MonitorCheck, label: "Display & processes", detail: "1 display · no screen share", ok: true },
  { icon: IdCard, label: "Identity match", detail: "Photo ID vs live face: 97.4%", ok: true },
  { icon: Lock, label: "Secure browser lock", detail: "Kiosk mode ready · clipboard disabled", ok: true },
];

function PreCheck() {
  const { examId } = Route.useParams();
  const exam = EXAMS.find((e) => e.id === examId) ?? EXAMS[0]!;
  const [agreed, setAgreed] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow={`${exam.code} · ${exam.id}`}
        title="Pre-flight security check"
        description="All six checks must pass. The question paper is decrypted only after the secure session is established."
        actions={<Tag tone="warning">Window open · closes 15:00 IST</Tag>}
      />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="System & identity checks">
          <ul className="grid gap-3 sm:grid-cols-2">
            {CHECKS.map((c) => (
              <li key={c.label} className="flex items-start gap-3 rounded-lg border border-border bg-surface/60 p-4">
                <c.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="text-sm font-medium">{c.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{c.detail}</p>
                </div>
                <Check className="ml-auto size-4 text-success" />
              </li>
            ))}
          </ul>
        </Panel>

        <div className="space-y-4">
          <Panel title="Exam rules">
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                "Stay alone in frame for the whole attempt.",
                "Leaving fullscreen or switching tabs raises a proctor flag.",
                "Copy/paste into the code editor is logged and reviewed.",
                "Per-question timers cannot be paused once started.",
                "Answers auto-save every 5 seconds; submission is final.",
              ].map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {r}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel>
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(Boolean(v))} />
              <span>
                I confirm I have read the rules and consent to AI proctoring, recording and audit
                logging for this attempt.
              </span>
            </label>
            <div className="mt-5 flex gap-2">
              <Button asChild variant="secondary" className="flex-1">
                <Link to="/app/exams">Cancel</Link>
              </Button>
              <Button asChild disabled={!agreed} className="flex-1">
                <Link to="/app/exams/$examId/attempt" params={{ examId: exam.id }}>
                  Enter secure exam
                </Link>
              </Button>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
