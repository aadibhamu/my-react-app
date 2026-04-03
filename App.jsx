import "./App.css";
import { useState } from "react";

function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.text();
    alert(data);
  };

  return (
    <div className="container">

      <h1>🎂 Birthday Decoration 🎉</h1>
      <p>Hum aapki party ko amazing banate hain 🎈</p>

      {/* Images */}
      <div className="gallery">
        <img src="https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e" />
        <img src="https://images.unsplash.com/photo-1607082349566-187342175e2f" />
        <img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d" />
        <img src="https://images.unsplash.com/photo-1599785209707-28d7d94e4a95" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <textarea name="message" placeholder="Message" onChange={handleChange}></textarea>
        <button type="submit">Send</button>
      </form>

    </div>
  );
}

export default App;