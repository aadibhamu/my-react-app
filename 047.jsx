import { useRef } from "react";

function Fortyseven(){
    const inputRef = useRef(null);

    function handleClick(){
        inputRef.current.focus();
    }

    return (
        <>
        <input ref={inputRef}  type="text" />
        <button onClick={handleClick}>
            focus input 
        </button>
        </>
    );
}
export default Fortyseven;