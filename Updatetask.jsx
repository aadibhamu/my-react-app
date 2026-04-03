import { useState, useEffect } from "react";          // यह file existing task edit करती है।
import { useParams } from "react-router-dom";

function UpdateTask() {

 const { id } = useParams();                 // यह URL से task id लेता है।

 const [formData, setFormData] = useState({
        title: "",
        description: "",
        assignTo: "",
        priority: "",
        sop: "",
        category: "",
        deadline: "",
        voiceNote: "",
        aiReview: false
 }); 

 useEffect(() => {

    fetch("http://localhost:5000/tasks")            // सारे tasks fetch करता है।
    .then(res => res.json())
    .then(data => {

        const task = data.find(t => t._id === id);     //matching task ढूंढता है।

        if(task){
            setFormData(task);                 // form में data fill हो जाता है।
        }

    });

 }, [id]);


 const handleChange = (e) => {

    const {name,value,type,checked} = e.target;

    setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value
    });

 };



 const handleSubmit = async (e) => {

    e.preventDefault();

    const response = await fetch(`http://localhost:5000/updateTask/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(formData)
    });                                        // MongoDB में task update हो जाता है।

    const data = await response.text();

    alert(data);

 };


 return(

<div className="container">

<h2>Update Task</h2>

<form onSubmit={handleSubmit} className="form">

<label>Task Title</label>
<input
type="text"
name="title"
value={formData.title}
onChange={handleChange}
/>

<label>Description</label>
<textarea
name="description"
value={formData.description}
onChange={handleChange}
/>

<label>Assign To</label>
<select name="assignTo" value={formData.assignTo} onChange={handleChange}>
<option>Rahul</option>
<option>Aman</option>
<option>Priya</option>
</select>

<label>Priority</label>
<select name="priority" value={formData.priority} onChange={handleChange}>
<option>Low</option>
<option>Medium</option>
<option>High</option>
</select>

<label>Category</label>
<select name="category" value={formData.category} onChange={handleChange}>
<option>Maintenance</option>
<option>Cleaning</option>
<option>Operations</option>
</select>

<label>Deadline</label>
<input
type="datetime-local"
name="deadline"
value={formData.deadline}
onChange={handleChange}
/>

<button type="submit">Update Task</button>

</form>

</div>

 );

}

export default UpdateTask;