import { useId } from "react";
import { Colours } from "../Colours";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export default function TextInput({ label, value, onChange, error }: Props) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div
      style={{
        backgroundColor: Colours.lightGrey,
        padding: 24,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error !== undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <span id={errorId} style={{ color: "red" }}>
          {error}
        </span>
      )}
    </div>
  );
}
