import { OptionRow, type AnswerProps } from "./shared";

const OPTIONS = ["True", "False"];

export function TrueFalseQuestion({ value, onChange, readOnly }: AnswerProps<boolean | null>) {
  return (
    <div className="space-y-2">
      {OPTIONS.map((o, i) => (
        <OptionRow
          key={o}
          index={i}
          label={o}
          selected={value === (i === 0)}
          disabled={readOnly}
          onClick={() => onChange(i === 0)}
        />
      ))}
    </div>
  );
}
