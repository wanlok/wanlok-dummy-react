import { signal, computed } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import RadioButtonGroup from "./RadioButtonGroup";

const name = signal("");
const isAustralianCitizen = signal(true);
const countryOfCitizenship = signal("");
const agree = signal(false);

// Only ask for a country when the user is not an Australian citizen.
const showCountry = computed(() => !isAustralianCitizen.value);
const formValid = computed(
  () =>
    name.value.trim() !== "" &&
    (!showCountry.value || countryOfCitizenship.value.trim() !== "") &&
    agree.value
);

function reset() {
  name.value = "";
  isAustralianCitizen.value = true;
  countryOfCitizenship.value = "";
  agree.value = false;
}

export default function Form() {
  useSignals();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        console.log({
          name: name.value,
          isAustralianCitizen: isAustralianCitizen.value,
          countryOfCitizenship: showCountry.value
            ? countryOfCitizenship.value
            : "",
          agree: agree.value,
        });
      }}
    >
      <div>
        <label>
          Name{" "}
          <input
            value={name.value}
            onChange={(e) => (name.value = e.target.value)}
          />
        </label>
      </div>
      <RadioButtonGroup
        label="Are you an Australian citizen?"
        options={[
          { label: "Yes", value: true },
          { label: "No", value: false },
        ]}
        value={isAustralianCitizen.value}
        onChange={(value) => (isAustralianCitizen.value = value)}
      />
      {showCountry.value && (
        <div>
          <label>
            Country of Citizenship{" "}
            <input
              value={countryOfCitizenship.value}
              onChange={(e) => (countryOfCitizenship.value = e.target.value)}
            />
          </label>
        </div>
      )}
      <div>
        <label>
          <input
            type="checkbox"
            checked={agree.value}
            onChange={(e) => (agree.value = e.target.checked)}
          />{" "}
          I agree to the terms
        </label>
      </div>
      <button type="submit" disabled={!formValid.value}>
        Submit
      </button>
      <button type="button" onClick={reset}>
        Reset
      </button>
    </form>
  );
}
