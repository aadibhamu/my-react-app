import {useState,useEffect} from "react";

function Fortythree(){
    const [count , setCount]=useState(0);

    useEffect(()=>{
        console.log("count updated:",count);
    },[count]);

    return(
         <>
         <h1>{count}</h1>
         <button onClick={()=>setCount(count +1)}>Increase</button>  
         </>
    );
}

export default Fortythree;