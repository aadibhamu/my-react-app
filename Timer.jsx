import { useState,useEffect } from "react";

function Timer(){
    const[count,setcount]=useState(0);
    useEffect(()=>{
        console.log("Timer started");
        const interval=setInterval(()=>{
            setcount(prev=>prev+1);
        },1000);

        return()=>{
            console.log("timer cleaned");
            clearInterval(interval);
        };
    },[]);
    return<h2>{count}</h2>;

}
export default Timer;