import { useReducer } from "react";

function reducer(State,action){
    
    if(action.type==="increment"){
        return{count:State.count+1};
    }

        if(action.type==="decrement"){
        return{count:State.count-1};
    }

    return State;
}
function Fifty(){
    const[State,dispath]=useReducer(reducer,{count:11});

    return(
        <>
        <h1>{State.count}</h1>
        <button onClick={()=>dispath({type:"increment"})}>+</button>
                <button onClick={()=>dispath({type:"decrement"})}>-</button>
        </>
    );
}
export default Fifty;