import { useRef ,useState} from "react";

function Fortyeight(){
    const countRef = useRef(0);
    const [count ,setCount] = useState(0);

    function increaseRef(){
        count.current++;
        console.log("REf:",count.current);
    }

    function increaseState(){
        setCount(count+1);
    }

    return(
        <>
        <h2>State:{count}</h2>
        <button onClick={increaseState}>Increase State</button>
                <button onClick={increaseState}>Increase Ref</button>
        </>
    );
}
export default Fortyeight;