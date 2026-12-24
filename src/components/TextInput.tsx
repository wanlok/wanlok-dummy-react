import { useId } from "react";
import { Colours } from "../Colours";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export default function TextInput({ label, value, onChange }: Props) {
  const id = useId();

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
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
