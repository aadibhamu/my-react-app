import { useState } from "react";
function Twenty(){
    const[message,setMessage]=useState("");
    const handleSubmit=(e)=> {
        e.preventDefault();
        console.log(message);

    };

    return(
        <form onSubmit ={ handleSubmit}>
            <textarea 
            rows="10"
            cols="20"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="writes somthing..."
            />
            <button type="Submit">Submit</button>
        </form>
    );
}
export default Twenty;