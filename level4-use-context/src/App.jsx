import { CounterProvider } from "./providers/CounterProvider";
import Counter from "./components/Counter";

export default function App() {
  return (
    <CounterProvider>
      <Counter />
    </CounterProvider>
  );
}
