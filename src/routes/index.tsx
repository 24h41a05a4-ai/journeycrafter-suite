import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Radar, ShieldCheck, Lock, KeyRound, ScanFace, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { DEMO_ACCOUNTS, ROLE_LABELS, type Role } from "@/lib/roles";
import { Tag } from "@/components/ztap/primitives";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in — ZTAP Zero-Trust Assessment Platform" },
      {
        name: "description",
        content:
          "Secure sign-in for the Zero-Trust AI Assessment Platform: MFA-protected access for students, faculty, examiners, proctors, controllers, auditors and administrators.",
      },
      { property: "og:title", content: "Sign in — ZTAP Zero-Trust Assessment Platform" },
      {
        property: "og:description",
        content: "MFA-protected, role-based access to secure online examinations with AI proctoring.",
      },
    ],
  }),
  component: LoginScreen,
});

function LoginScreen() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<"credentials" | "mfa">("credentials");
  const [email, setEmail] = useState("student@ztap.edu");
  const [password, setPassword] = useState("demo-password");
  const [role, setRole] = useState<Role>("STUDENT");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submitCredentials(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@") || password.length < 4) {
      setError("Enter a valid institutional email and password.");
      return;
    }
    setError(null);
    setStep("mfa");
  }

  function submitMfa(e: React.FormEvent) {
    e.preventDefault();
    if (otp.replace(/\D/g, "").length !== 6) {
      setError("Enter the 6-digit code from your authenticator app.");
      return;
    }
    signIn(email, role);
    navigate({ to: "/app" });
  }

  return (
    <div className="grid-backdrop min-h-screen">
      <div className="mx-auto grid min-h-screen w-full max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
        <section>
          <div className="flex items-center gap-2.5">
            <div className="grid size-10 place-items-center rounded-lg bg-primary/12 text-primary">
              <Radar className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">ZTAP</p>
              <p className="label-mono mt-0.5">BRD-EDU-ZTAP-001 · V1.0 + ADD-01</p>
            </div>
          </div>

          <h1 className="mt-8 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Zero-Trust AI
            <br />
            Assessment Platform
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Secure online examinations with AI proctoring, question-bank secrecy, multi-format
            question engine (MCQ, text, coding) and an append-only tamper-evident audit trail. Every
            request is authenticated, authorised and logged — nothing is trusted by default.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, t: "Zero-trust session", d: "Device posture + continuous re-verification" },
              { icon: Lock, t: "Sealed question bank", d: "Encrypted at rest, released just-in-time" },
              { icon: ScanFace, t: "AI proctoring", d: "Face, gaze, audio and environment signals" },
              { icon: KeyRound, t: "MFA + RBAC", d: "Seven roles, least-privilege by default" },
            ].map((f) => (
              <li key={f.t} className="panel flex gap-3 p-4">
                <f.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium">{f.t}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{f.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel p-6 sm:p-8">
          {step === "credentials" ? (
            <form onSubmit={submitCredentials} className="space-y-5">
              <div>
                <Tag tone="primary">Step 1 of 2 · Credentials</Tag>
                <h2 className="mt-3 text-xl font-semibold">Sign in to your workspace</h2>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Prototype build — any password of 4+ characters is accepted.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Institutional email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Sign in as</Label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => {
                    const nextRole = e.target.value as Role;
                    setRole(nextRole);
                    const acc = DEMO_ACCOUNTS.find((a) => a.role === nextRole);
                    if (acc) setEmail(acc.email);
                  }}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {DEMO_ACCOUNTS.map((a) => (
                    <option key={a.role} value={a.role}>
                      {ROLE_LABELS[a.role]}
                    </option>
                  ))}
                </select>
              </div>

              {error ? <p className="text-xs text-destructive">{error}</p> : null}

              <Button type="submit" className="w-full">
                Continue to MFA <ArrowRight className="size-4" />
              </Button>

              <div className="flex items-center justify-between text-xs">
                <Link to="/forgot-password" className="text-primary hover:underline">
                  Forgot password?
                </Link>
                <span className="text-muted-foreground">Need access? Contact your controller.</span>
              </div>
            </form>
          ) : (
            <form onSubmit={submitMfa} className="space-y-5">
              <div>
                <Tag tone="warning">Step 2 of 2 · Multi-factor</Tag>
                <h2 className="mt-3 text-xl font-semibold">Verify it&apos;s you</h2>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Enter the 6-digit code for <span className="font-mono">{email}</span>. Any 6 digits
                  work in this prototype.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="otp">Authenticator code</Label>
                <Input
                  id="otp"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="••••••"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="text-center font-mono text-lg tracking-[0.5em]"
                />
              </div>

              {error ? <p className="text-xs text-destructive">{error}</p> : null}

              <Button type="submit" className="w-full">
                Verify and enter <ArrowRight className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => {
                  setStep("credentials");
                  setError(null);
                }}
              >
                Back
              </Button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
