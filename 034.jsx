import{BrowserRouter,Routes,Route}from "react-Router-dom";

import Home from"./Home";
import About from "./About";

function Twentyfour(){
    return(
        <BrowserRouter>
        <Routes>
             <Route path="/Home" element={<Home />} />
            <Route path="/about" element={<About />} />
        </Routes>
        </BrowserRouter>
    );
}

export default Twentyfour;