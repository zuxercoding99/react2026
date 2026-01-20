/**
 * React permite usar operadores JS para renderizar condicionalmente.
 */

function MyConditional() {
  return (
    <>
      <Child isLoggedIn={true}></Child>
    </>
  );
}

function Child({ isLoggedIn }) {
  return (
    <>
      {isLoggedIn ? <p>Welcome</p> : <p>Please login</p>}
      {isLoggedIn && <p>Have a nice day!</p>}
    </>
  );
}

export default MyConditional;
