import { useState } from "react";

function Thirtyeight() {
  const [show, setShow] = useState(true);

  return (
    <>
      <button onClick={() => setShow(!show)}>
        Toggle
      </button>

      {show && <h2>This is visible.... 
            Jharkhand, known as the "Land of Forests," is a state in eastern India, created on November 15, 2000, by separating the southern part of Bihar
                   </h2>}
    </>
  );
}

export default Thirtyeight;