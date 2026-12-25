import { signal, computed } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import { formSchema } from "../schemas/formSchema";
import RadioButtonGroup from "./RadioButtonGroup";
import TextInput from "./TextInput";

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
const showCountryOfCitizenship = computed(
  () => !form.value.isAustralianCitizen,
);
const validation = computed(() => formSchema.safeParse(form.value));
const submitted = signal(false);

function errorFor(field: keyof FormState) {
  if (!submitted.value) return undefined;
  return validation.value.error?.issues.find((issue) => issue.path[0] === field)
    ?.message;
}

function reset() {
  form.value = initialForm;
  submitted.value = false;
}

export default function Form() {
  useSignals();

  return (
    <form
      style={{ display: "flex", flexDirection: "column", gap: 1 }}
      onSubmit={(e) => {
        e.preventDefault();
        submitted.value = true;
        // Log the parsed data, which has whitespace trimmed.
        if (validation.value.success) console.log(validation.value.data);
      }}
    >
      <TextInput
        label="Name"
        value={form.value.name}
        error={errorFor("name")}
        onChange={(value) => {
          submitted.value = false;
          form.value = { ...form.value, name: value };
        }}
      />
      <RadioButtonGroup
        label="Are you an Australian citizen?"
        options={[
          { label: "Yes", value: true },
          { label: "No", value: false },
        ]}
        value={form.value.isAustralianCitizen}
        onChange={(value) => {
          submitted.value = false;
          form.value = {
            ...form.value,
            isAustralianCitizen: value,
            countryOfCitizenship: value ? null : "",
          };
        }}
      />
      {showCountryOfCitizenship.value && (
        <TextInput
          label="Country of Citizenship"
          value={form.value.countryOfCitizenship ?? ""}
          error={errorFor("countryOfCitizenship")}
          onChange={(value) => {
            submitted.value = false;
            form.value = { ...form.value, countryOfCitizenship: value };
          }}
        />
      )}
      <button type="submit">Submit</button>
      <button type="button" onClick={reset}>
        Reset
      </button>
    </form>
  );
}
