import { signal, computed } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";

const count = signal(0);
const doubled = computed(() => count.value * 2);

export default function Counter() {
  useSignals();

  return (
    <div>
      <p>Count: {count.value}</p>
      <p>Doubled: {doubled.value}</p>
      <button onClick={() => count.value++}>+1</button>
      <button onClick={() => count.value--}>-1</button>
      <button onClick={() => (count.value = 0)}>Reset</button>
    </div>
  );
}
