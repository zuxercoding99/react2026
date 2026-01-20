import { useEffect } from "react";

function BasicUseEffect() {
  useEffect(() => {
    console.log("Today is a nice day!");
    return () => {
      console.log("Cleaning");
    };
  }, []);

  return (
    <>
      <p>Today is a nice day!</p>
    </>
  );
}

export default BasicUseEffect;
