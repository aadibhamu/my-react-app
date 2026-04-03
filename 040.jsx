import { useState } from "react";

function Forty() {
  const [user, setUser] = useState({
    name: "",
    age: ""
  });

  return (
    <>
      <input
        type="text"
        placeholder="Name"
        onChange={(e) =>
          setUser({ ...user, name: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Age"
        onChange={(e) =>
          setUser({ ...user, age: e.target.value })
        }
      />

      <h2>Name: {user.name}</h2>
      <h2>Age: {user.age}</h2>
    </>
  );
}

export default Forty;