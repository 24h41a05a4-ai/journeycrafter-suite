import Editor from "@monaco-editor/react";

/**
 * Monaco editor surface. Browser-only: loaded lazily behind <ClientOnly>.
 * Provides line numbers, syntax highlighting, auto indentation, bracket
 * matching/colourisation, code completion and formatting.
 */
export default function MonacoSurface({
  code,
  monacoLang,
  onChange,
  readOnly,
}: {
  code: string;
  monacoLang: string;
  onChange: (next: string) => void;
  readOnly: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <Editor
        height="420px"
        language={monacoLang}
        theme="vs-dark"
        value={code}
        onChange={(v) => onChange(v ?? "")}
        options={{
          readOnly,
          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          fontSize: 13,
          lineNumbers: "on",
          minimap: { enabled: false },
          automaticLayout: true,
          autoIndent: "full",
          formatOnPaste: true,
          formatOnType: true,
          matchBrackets: "always",
          bracketPairColorization: { enabled: true },
          tabSize: 2,
          scrollBeyondLastLine: false,
          quickSuggestions: true,
          suggestOnTriggerCharacters: true,
          renderWhitespace: "selection",
          contextmenu: false,
        }}
      />
    </div>
  );
}
