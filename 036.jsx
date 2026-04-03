import { useState } from "react";

function Thirtysix(){
    const[count,setCount]=useState(1000);
    const handleDecrease=()=>{
        setCount(count -1);
    };

    return(
        <>
        <h1> {count}</h1>
        <button onClick={handleDecrease}>
        Decrease
        </button>
        </>
    );
}

 export default Thirtysix;