import { useState } from "react";
import Timer from "./Timer";
function Fortyfive(){
    const[show,setShow]=useState(true);

    return (
        <div >
            <button onClick={()=>setShow(!show)}>
                Toggle timer
                </button>
                {show&&<Timer />}
        </div>
    );
}
export default Fortyfive;