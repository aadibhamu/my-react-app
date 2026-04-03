import { useState } from "react";

function Thirtynine() {
  const [items, setItems] = useState([]);

  const addItem = () => {
    setItems([...items, "New Item"]);
  };

  return (
    <>
      <button onClick={addItem}>Add Item</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default Thirtynine;