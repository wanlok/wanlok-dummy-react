import { useId } from "react";

type Option<T> = {
  label: string;
  value: T;
};

type Props<T> = {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
};

export default function RadioButtonGroup<T>({
  label,
  options,
  value,
  onChange,
}: Props<T>) {
  const id = useId();

  return (
    <div role="radiogroup" aria-labelledby={id}>
      <span id={id}>{label}</span>
      {options.map((option) => (
        <label key={option.label}>
          {" "}
          <input
            type="radio"
            name={id}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />{" "}
          {option.label}
        </label>
      ))}
    </div>
  );
}
