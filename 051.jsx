import { useState, useCallback } from "react";
import Child from "./Child1";

function Fiftyone() {
  const [count, setCount] = useState(0);

  console.log("Parent Rendered");

  // useCallback function
  const handleClick = useCallback(() => {
    console.log("Button inside Child clicked");
  }, []);

  return (
    <>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <Child onClick={handleClick} />
    </>
  );
}

export default Fiftyone;