import { useState } from "react";

function Eighteen(){

   const[name,setName]= useState("");
   const handlesubmit = (e) => {
    e.preventDefault();
    alert("form Submitted:" + name);

   };
   return(
    <div> 
        <form onSubmit= {handlesubmit}>
            <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}/>

        <button type = "submit">Submit</button>
        </form>
    </div>

   );
}

export default Eighteen;