import { useId } from "react";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export default function TextInput({ label, value, onChange }: Props) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>{label}</label>{" "}
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
