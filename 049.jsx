import { useRef } from "react";
import "./App.css";

function  Fortynine() {

  const imgRef = useRef(null);
  const zoomed = useRef(false);

  function handleZoom() {

    if (!zoomed.current) {
      imgRef.current.style.transform = "scale(1.8)";
      zoomed.current = true;
    } else {
      imgRef.current.style.transform = "scale(1)";
      zoomed.current = false;
    }
  }

  return (
    <div className="container">
      <img
        ref={imgRef}
        src="https://picsum.photos/300"
        alt="demo"
        className="image"
        onClick={handleZoom}
      />
    </div>
  );
}

export default Fortynine;