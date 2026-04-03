
import { useState } from "react";

const Four = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
    {isLoggedIn ? <h1>Welcome to my page</h1> : <h2>Please Login</h2>}

    <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login
      </button>
</div>

  )
};
export default Four;


// Ternary operator