import { useState } from "react";

function Thirtyseven() {
  const [name, setName] = useState("");

  return (
    <>
      <input
        type="text"
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />
      <h2>aditya {name}</h2>
    </>
  );
}

export default Thirtyseven;