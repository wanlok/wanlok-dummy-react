import { signal, computed } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";

const name = signal("");
const isAustralianCitizen = signal("yes");
const agree = signal(false);

const formValid = computed(() => name.value.trim() !== "" && agree.value);

function reset() {
  name.value = "";
  isAustralianCitizen.value = "yes";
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
      <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
        <legend style={{ padding: 0 }}>Are you an Australian citizen?</legend>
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
      </fieldset>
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
