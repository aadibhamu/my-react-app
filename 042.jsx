import { useEffect } from "react";

function Fortytwo(){
    useEffect(() =>{
        console.log("component mounted");
    },[]);

    return <h1>An inspirational tale of a tiny bird trying to stop a massive fire with determination.
</h1>
}
export default Fortytwo;