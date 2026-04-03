import { useState } from "react";

const Five = () => {
  const [names, setNames] = useState(["Aadi", "Rahul"]);

  const addName = () => {
    setNames([...names, "Aman"]);
  };

  return (
    <div>
     

      {names.map((name, index) => (
        <p key={index}>{name}</p>
      ))}

      <button onClick={addName}>Add Name</button>
    </div>
  );
};

export default Five;

 // spread operater
