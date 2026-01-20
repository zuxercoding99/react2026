import { useState } from "react";

export function CounterProvider({ children }) {
  const [count, setCount] = useState(0);

  const value = {
    count,
    increment: () => setCount((c) => c + 1),
    decrement: () => setCount((c) => c - 1),
  };

  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
}
