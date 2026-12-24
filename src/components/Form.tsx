import { signal, computed } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import RadioButtonGroup from "./RadioButtonGroup";

type FormState = {
  name: string;
  isAustralianCitizen: boolean;
  countryOfCitizenship: string | null;
};

const initialForm: FormState = {
  name: "",
  isAustralianCitizen: true,
  countryOfCitizenship: null,
};

const form = signal(initialForm);

// Only ask for a country when the user is not an Australian citizen.
const showCountryOfCitizenship = computed(() => !form.value.isAustralianCitizen);
const formValid = computed(
  () =>
    form.value.name.trim() !== "" &&
    (!showCountryOfCitizenship.value ||
      (form.value.countryOfCitizenship ?? "").trim() !== ""),
);

function reset() {
  form.value = initialForm;
}

export default function Form() {
  useSignals();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        console.log(form.value);
      }}
    >
      <div>
        <label>
          Name{" "}
          <input
            value={form.value.name}
            onChange={(e) =>
              (form.value = { ...form.value, name: e.target.value })
            }
          />
        </label>
      </div>
      <RadioButtonGroup
        label="Are you an Australian citizen?"
        options={[
          { label: "Yes", value: true },
          { label: "No", value: false },
        ]}
        value={form.value.isAustralianCitizen}
        onChange={(value) =>
          (form.value = {
            ...form.value,
            isAustralianCitizen: value,
            countryOfCitizenship: value ? null : "",
          })
        }
      />
      {showCountryOfCitizenship.value && (
        <div>
          <label>
            Country of Citizenship{" "}
            <input
              value={form.value.countryOfCitizenship ?? ""}
              onChange={(e) =>
                (form.value = {
                  ...form.value,
                  countryOfCitizenship: e.target.value,
                })
              }
            />
          </label>
        </div>
      )}
      <button type="submit" disabled={!formValid.value}>
        Submit
      </button>
      <button type="button" onClick={reset}>
        Reset
      </button>
    </form>
  );
}
