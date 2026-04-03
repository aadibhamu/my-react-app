import { useState, useMemo } from "react";

function slowFactorial(num) {
  console.log("Calculation ho rahi hai...");
  
  for (let i = 0; i < 1000000000; i++) {} // heavy loop

  return num <= 1 ? 1 : num * slowFactorial(num - 1);
}

function Fiftytwo() {

  const [number, setNumber] = useState(5);
  const [dark, setDark] = useState(false);

  const factorial = useMemo(() => {
    return slowFactorial(number);
  }, [number]);

  const themeStyle = {
    backgroundColor: dark ? "black" : "white",
    color: dark ? "white" : "black",
    padding: "20px"
  };

  return (
    <div style={themeStyle}>
      <h1>Factorial: {factorial}</h1>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />

      <button onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>
    </div>
  );
}

export default Fiftytwo;