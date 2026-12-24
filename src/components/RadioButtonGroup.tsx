import { useId } from "react";
import { Colours } from "../Colours";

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
    <div
      role="radiogroup"
      aria-labelledby={id}
      style={{
        backgroundColor: Colours.lightGrey,
        padding: 24,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <span id={id}>{label}</span>
      <span style={{ display: "flex", gap: 8 }}>
        {options.map((option, index) => {
          const optionId = `${id}-${index}`;

          return (
            <span key={option.label}>
              <label htmlFor={optionId}>{option.label}</label>
              <input
                id={optionId}
                type="radio"
                name={id}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
              />
            </span>
          );
        })}
      </span>
    </div>
  );
}
