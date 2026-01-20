import { useContext } from "react";
import { CounterContext } from "../contexts/CounterContext";

function Counter() {
  const { count, increment, decrement } = useContext(CounterContext);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </>
  );
}

export default Counter;
