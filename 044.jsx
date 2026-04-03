import { useEffect } from "react";



useEffect(()=>{
    const timer = setInterval(()=>{
        console.log("running....");
    },1000);

    return()=>{
        clearInterval(timer);
    };
},[]);