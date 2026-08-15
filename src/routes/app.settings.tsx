import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { LANGUAGES } from "@/lib/mock-data";
import { DataTable, PageHeader, Panel, Tag, Td } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/settings")({
  head: () => ({
    meta: [
      { title: "Platform settings — ZTAP admin" },
      {
        name: "description",
        content: "Configure zero-trust security policy, AI proctoring thresholds, code execution limits and retention.",
      },
      { property: "og:title", content: "Platform settings — ZTAP admin" },
      { property: "og:description", content: "Security, proctoring and code-execution configuration." },
    ],
  }),
  component: SettingsScreen,
});

function SettingsScreen() {
  const [mfaRequired, setMfaRequired] = useState(true);
  const [secureBrowser, setSecureBrowser] = useState(true);
  const [autoLock, setAutoLock] = useState(false);
  const [recording, setRecording] = useState(true);
  const [idle, setIdle] = useState(10);
  const [retention, setRetention] = useState(365);
  const [runtimes, setRuntimes] = useState<Record<string, boolean>>(
    Object.fromEntries(LANGUAGES.map((l) => [l.name, l.enabled])),
  );
  const [version, setVersion] = useState(41);

  const save = () => {
    if (idle < 1 || retention < 30) {
      toast.error("Invalid policy values", {
        description: "Idle timeout must be ≥ 1 min and evidence retention ≥ 30 days.",
      });
      return;
    }
    const next = version + 1;
    setVersion(next);
    const enabled = Object.entries(runtimes).filter(([, v]) => v).length;
    toast.success(`Configuration saved as v${next}`, {
      description: `MFA ${mfaRequired ? "required" : "optional"} · kiosk ${secureBrowser ? "on" : "off"} · auto-lock ${autoLock ? "on" : "off"} · recording ${recording ? "on" : "off"} · idle ${idle} min · retention ${retention} d · ${enabled} runtimes enabled`,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Administrator"
        title="Platform settings"
        description="Configuration changes are versioned and require a reason. Security-relevant toggles notify the Examination Controller."
        actions={
          <div className="flex items-center gap-3">
            <span className="label-mono">config v{version}</span>
            <Button size="sm" onClick={save}>
              Save changes
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Zero-trust security policy">
          <div className="space-y-4">
            {[
              ["Require MFA for all roles", mfaRequired, setMfaRequired],
              ["Enforce secure browser / kiosk mode", secureBrowser, setSecureBrowser],
              ["Auto-lock session at risk score ≥ 85", autoLock, setAutoLock],
              ["Record candidate video & audio", recording, setRecording],
            ].map(([label, value, setter]) => (
              <label key={label as string} className="flex items-center justify-between gap-4 text-sm">
                <span>{label as string}</span>
                <Switch
                  checked={value as boolean}
                  onCheckedChange={(v) => (setter as (b: boolean) => void)(Boolean(v))}
                />
              </label>
            ))}
            <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="idle">Idle timeout (min)</Label>
                <Input id="idle" type="number" value={idle} onChange={(e) => setIdle(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ret">Evidence retention (days)</Label>
                <Input id="ret" type="number" value={retention} onChange={(e) => setRetention(Number(e.target.value))} />
              </div>
            </div>
          </div>
        </Panel>

        <Panel title="AI proctoring thresholds">
          <div className="space-y-4">
            {[
              ["Multiple faces", "flag immediately", "danger"],
              ["Gaze off-screen", "> 8 s sustained", "warning"],
              ["Tab / focus loss", "3 events", "warning"],
              ["Unknown voice detected", "> 2 s", "danger"],
              ["Clipboard paste in editor", "always log", "warning"],
            ].map(([signal, rule, tone]) => (
              <div key={signal as string} className="flex items-center justify-between gap-4 text-sm">
                <span>{signal as string}</span>
                <Tag tone={tone as "danger" | "warning"}>{rule as string}</Tag>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Code Execution Service" subtitle="Network-isolated, ephemeral sandbox per submission">
        <DataTable columns={["Runtime", "Version", "Time limit", "Memory", "State"]}>
          {LANGUAGES.map((l) => (
            <tr key={l.name}>
              <Td>{l.name}</Td>
              <Td className="font-mono text-xs">{l.version}</Td>
              <Td className="font-mono text-xs">{l.time} ms</Td>
              <Td className="font-mono text-xs">{l.mem} MB</Td>
              <Td>
                <Switch
                  checked={runtimes[l.name] ?? false}
                  onCheckedChange={(v) => {
                    setRuntimes((r) => ({ ...r, [l.name]: Boolean(v) }));
                    toast.info(`${l.name} ${v ? "enabled" : "disabled"} for new exams`);
                  }}
                />
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </>
  );
}
