import { useSyncExternalStore } from "react";

// A tiny hand-rolled external store: the state lives outside React.
let count = 0;
const listeners = new Set<() => void>();

const store = {
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => count,
  set: (next: number) => {
    count = next;
    listeners.forEach((listener) => listener());
  },
};

export const Counter2 = () => {
  const value = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const doubled = value * 2; // no computed(): derive it during render

  return (
    <div>
      <p>Count: {value}</p>
      <p>Doubled: {doubled}</p>
      <button onClick={() => store.set(value + 1)}>+1</button>
      <button onClick={() => store.set(value - 1)}>-1</button>
      <button onClick={() => store.set(0)}>Reset</button>
    </div>
  );
};
