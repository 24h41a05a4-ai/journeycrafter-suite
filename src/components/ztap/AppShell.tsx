import { Link, useRouterState } from "@tanstack/react-router";
import {
  Gauge,
  CalendarClock,
  Award,
  ShieldCheck,
  Database,
  Layers,
  PenLine,
  Video,
  TriangleAlert,
  Users,
  Settings,
  ScrollText,
  CheckCheck,
  ChartNoAxesColumn,
  LogOut,
  Radar,
} from "lucide-react";
import type { ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import { ROLE_LABELS, ROLE_NAV, ROLE_SHORT } from "@/lib/roles";
import { cn } from "@/lib/utils";

const ICONS: Record<string, typeof Gauge> = {
  gauge: Gauge,
  calendar: CalendarClock,
  award: Award,
  shield: ShieldCheck,
  database: Database,
  layers: Layers,
  pen: PenLine,
  video: Video,
  alert: TriangleAlert,
  users: Users,
  settings: Settings,
  scroll: ScrollText,
  check: CheckCheck,
  chart: ChartNoAxesColumn,
};

export function AppShell({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (!user) return null;
  const nav = ROLE_NAV[user.role];

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="flex items-center gap-2.5 px-5 py-5">
          <div className="grid size-9 place-items-center rounded-lg bg-primary/12 text-primary">
            <Radar className="size-5" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">ZTAP</p>
            <p className="label-mono mt-1">Zero-Trust Assessment</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-2">
          {nav.map((item) => {
            const Icon = ICONS[item.icon] ?? Gauge;
            const active = item.to === "/app" ? pathname === "/app" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-[inset_2px_0_0_0_var(--color-primary)]"
                    : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <div className="rounded-lg bg-sidebar-accent/50 px-3 py-3">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="label-mono mt-1 truncate">
              {ROLE_SHORT[user.role]} · {user.id}
            </p>
          </div>
          <Link
            to="/logout"
            className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-destructive/12 hover:text-destructive"
          >
            <LogOut className="size-4" />
            Sign out
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-border bg-background/85 px-5 py-3 backdrop-blur">
          <div className="min-w-0 flex-1">
            <p className="label-mono">{ROLE_LABELS[user.role]} workspace</p>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              Session hardened · MFA verified · all actions written to the immutable audit trail
            </p>
          </div>
          <span className="hidden items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-success sm:inline-flex">
            <span className="size-1.5 rounded-full bg-success" /> Zero-trust active
          </span>
        </header>

        <div className="lg:hidden">
          <nav className="flex gap-1 overflow-x-auto border-b border-border bg-sidebar px-3 py-2">
            {nav.map((item) => {
              const active = item.to === "/app" ? pathname === "/app" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "whitespace-nowrap rounded-md px-3 py-1.5 text-xs",
                    active ? "bg-primary/15 text-primary" : "text-muted-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link to="/logout" className="whitespace-nowrap rounded-md px-3 py-1.5 text-xs text-destructive">
              Sign out
            </Link>
          </nav>
        </div>

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-5 py-8">{children}</main>
      </div>
    </div>
  );
}
