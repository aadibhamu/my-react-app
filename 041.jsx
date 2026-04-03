import { useState } from "react";

function Fortyone() {
  const [count, setCount] = useState(1000);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(prev => prev + 1)}>
        Increase
      </button>
    </>
  );
}

export default Fortyone;