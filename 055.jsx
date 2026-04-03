import { useState } from "react";

function Fiftyfive(){

 const [name,setName] = useState("");
 const [message,setMessage] = useState("");

 const sendData = async () => {

  const response = await fetch("http://localhost:5000/message",{

   method:"POST",
   headers:{
    "Content-Type":"application/json"
   },
   body:JSON.stringify({name:name})

  });

  const data = await response.json();

  setMessage(data.message);

 };

 return(

  <div>

   <h2>React Promise Example</h2>

   <input
   type="text"
   placeholder="Enter name"
   value={name}
   onChange={(e)=>setName(e.target.value)}
   />

   <br/><br/>

   <button onClick={sendData}>Send</button>

   <h3>{message}</h3>

  </div>

 );

}

export default Fiftyfive;

