/**
 * Los props permiten pasar datos y funciones desde un componente padre a un componente hijo
 */

function MyProps() {
  return (
    <>
      <h1>I'm props and have two children</h1>
      <ChildOne name="Z"></ChildOne>
      <ChildTwo name="K">
        <p>Im the second son</p>
      </ChildTwo>
    </>
  );
}

function ChildOne(props) {
  return (
    <>
      <p>Im the first son and my names is {props.name}</p>
    </>
  );
}

function ChildTwo({ name, children }) {
  return (
    <>
      {children}
      <p>My names is {name}</p>
    </>
  );
}

export default MyProps;
