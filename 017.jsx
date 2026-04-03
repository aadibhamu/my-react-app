import { useState } from "react";

function Seventeen(){
    const[User,setusers] = useState(["aditya","rahul"]);

    return (
        <div>
            <h1>user</h1>
          {User.map((user,indix) =>(
            <h2 key={indix}>{user}</h2>
          ))}

          <buton onClick = {() => setusers([...User,"aman"])}>
            Add user
          </buton>
        </div>
    );
}
export default Seventeen;