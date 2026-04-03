import useCounter from "./useCounter";

function Fiftythree() {

  const { count, increment, decrement } = useCounter(5);

  return (
    <>
      <h1>{count}</h1>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </>
  );
}

export default Fiftythree;