import { useState, useEffect } from "react";

function Watch() {

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "black",
      color: "lime",
      flexDirection: "column",
      fontFamily: "monospace"
    }}>

      <h1 style={{fontSize:"50px"}}>
        {time.toLocaleTimeString()}
      </h1>

      <h2>
        {time.toDateString()}
      </h2>

    </div>
  );
}

export default Watch;