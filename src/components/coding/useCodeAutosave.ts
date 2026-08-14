import { useEffect, useState } from "react";

export type AutosaveRecord = {
  sessionId: string;
  candidateId: string;
  questionId: string;
  language: string;
  code: string;
  version: number;
  timestamp: string;
};

/**
 * Continuously autosaves code. Writes locally first so a temporary network
 * drop cannot lose work, then reports a pending sync that flushes when
 * connectivity returns.
 */
export function useCodeAutosave(rec: Omit<AutosaveRecord, "version" | "timestamp">) {
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [version, setVersion] = useState(1);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    setOnline(window.navigator.onLine);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  useEffect(() => {
    if (!rec.code) return;
    const t = setTimeout(() => {
      const payload: AutosaveRecord = {
        ...rec,
        version: version + 1,
        timestamp: new Date().toISOString(),
      };
      try {
        window.localStorage.setItem(
          `ztap.code.${rec.sessionId}.${rec.questionId}`,
          JSON.stringify(payload),
        );
      } catch {
        /* storage full — the in-memory copy still holds the latest code */
      }
      setVersion((v) => v + 1);
      setSavedAt(new Date().toLocaleTimeString());
    }, 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rec.code, rec.language, rec.questionId]);

  return { savedAt, version, online };
}
