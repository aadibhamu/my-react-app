import { useState } from "react";

function Twentytwo() {

  const [city, setCity] = useState("");

  const cities = ["Delhi", "Jaipur", "Mumbai", "Pune"];

  return (
    <div>

      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        <option value="">-- Select City --</option>

        {cities.map((item, index) => (
          <option key={index} value={item}>
            {item}
          </option>
        ))}

      </select>

      <p>Selected: {city}</p>

    </div>
  );
}

export default Twentytwo;
