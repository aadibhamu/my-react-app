import { useState } from "react";
function Twentyfour(){
    const[agree,setAgree]=useState(false);

    const handleSubmit=(e)=> {
        e.preventDefault();
        console.log("user Agree:",agree);
    };

    return(
        <form onSubmit={handleSubmit}>
            <label>
                <input 
                type="checkbox"
                checked={agree}
                onChange={(e)=> setAgree(e.target.checked)}
                />
                I Agree to terms 
                
            </label>
        </form>
    );
}
export default Twentyfour;