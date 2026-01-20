/**
 * En JSX se usan expresiones JS, y map es la forma estándar de renderizar listas.
 */

function MyList() {
  const myList = ["One", "Two", "Three"];

  return (
    <>
      <p>
        The numbers in english are:{" "}
        {myList.map((item, index) => (
          <strong key={index}>
            {item}
            {index < myList.length - 1 ? ", " : ""}
          </strong>
        ))}
      </p>
    </>
  );
}

export default MyList;
