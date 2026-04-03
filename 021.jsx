import { useState } from "react";

function Twentyone() {
    const [city, setCity] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("selected City:", city);
    };

    return (
        <form onSubmit={handleSubmit}>
            <select
                value={city}
                onChange={(e) => setCity(e.target.value)}>

                <option value="">Select city</option>
                <option value="dehli">dehli</option>
                <option value="jaipur">jaipur</option>
                <option value="mumbai">mumbai</option>
            </select>

        </form>
    );
}

export default Twentyone;