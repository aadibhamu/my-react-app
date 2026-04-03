import { useState } from "react";
function Twentyfive(){

    const[gender,setGender]=useState("");
    const handleSubmit=(e)=>{

        e.preventDefault();
        console.log("selected Gender:",gender);
    };

    return (
        <form onSubmit={handleSubmit}>

            <label>
                <input 
                type="radio"
                value="Male"
                cheacked={gender==="Male"}
                onChange={(e)=>setGender(e.target.value)}
                />
                Male
            </label>
            <lable>
                <input 
                type="radio"
                value="Female"
                cheacked={gender==="Female"}
                onChange={(e)=>setGender(e.target.value)}
                />
                Female
            </lable>
        </form>
    );
}
export default Twentyfive;