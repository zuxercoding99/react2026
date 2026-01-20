/**
 `useState` agrega estado interno a un componente funcional.

Cuando el estado cambia, React vuelve a ejecutar la función del componente (re-render).
 */

import { useState } from "react";

function MyState() {
  const [count, setCount] = useState(0);

  const aumentarContador = () => {
    setCount((count) => count + 1);
  };

  return (
    <>
      <h1>Uso del estado</h1>
      <p>Contador: {count}</p>
      <Child aumentarContador={aumentarContador}></Child>
    </>
  );
}

function Child({ aumentarContador }) {
  return (
    <>
      <button type="button" onClick={aumentarContador}>
        Aumentar contador
      </button>
    </>
  );
}

export default MyState;
