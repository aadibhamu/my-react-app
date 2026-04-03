function Sixteen(){
    const names = ["aditya", "rahul","aman"];
    return(
        <div>
            <h1>Name list</h1>
            {names.map((item)=>(
                <h2>{item}</h2>
            ))}
        </div>
    );
}

  export default Sixteen;