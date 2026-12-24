import { signal, computed } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";

const name = signal("");
const isAustralianCitizen = signal("yes");
const countryOfCitizenship = signal("");
const agree = signal(false);

// Only ask for a country when the user is not an Australian citizen.
const showCountry = computed(() => isAustralianCitizen.value === "no");
const formValid = computed(
  () =>
    name.value.trim() !== "" &&
    (!showCountry.value || countryOfCitizenship.value.trim() !== "") &&
    agree.value
);

function reset() {
  name.value = "";
  isAustralianCitizen.value = "yes";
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
      <div role="radiogroup" aria-labelledby="citizen-question">
        <span id="citizen-question">Are you an Australian citizen?</span>{" "}
        <label>
          <input
            type="radio"
            name="isAustralianCitizen"
            value="yes"
            checked={isAustralianCitizen.value === "yes"}
            onChange={(e) => (isAustralianCitizen.value = e.target.value)}
          />{" "}
          Yes
        </label>{" "}
        <label>
          <input
            type="radio"
            name="isAustralianCitizen"
            value="no"
            checked={isAustralianCitizen.value === "no"}
            onChange={(e) => (isAustralianCitizen.value = e.target.value)}
          />{" "}
          No
        </label>
      </div>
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
