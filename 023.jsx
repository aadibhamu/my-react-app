import { useState } from "react";

function Twentythree() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    };

    const handleSubmit = (e) => {

        e.preventDefault();
        console.log(formData);
    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
            />

            <input
                type="email"
                name="email"
                placeholder="email"
                value={formData.email}
                onChange={handleChange}
            />
            <input
                type="age"
                name="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
            />

        </form>
    );
}
export default Twentythree;
